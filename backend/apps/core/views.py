
from django.db import models, transaction
from django.utils import timezone
from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.buildings.models import BuildingMembership
from apps.notifications.models import Notification

from .models import Announcement
from .serializers import AnnouncementSerializer


class AnnouncementListView(ListAPIView):
    serializer_class = AnnouncementSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        now = timezone.now()

        building_ids = BuildingMembership.objects.filter(
            user=self.request.user,
            is_active=True
        ).values_list("building_id", flat=True)

        return Announcement.objects.filter(
            building_id__in=building_ids,
            is_published=True
        ).filter(
            models.Q(publish_at__isnull=True) |
            models.Q(publish_at__lte=now)
        ).filter(
            models.Q(expires_at__isnull=True) |
            models.Q(expires_at__gte=now)
        ).select_related(
            "building", "created_by"
        ).distinct()


class AnnouncementPublishView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        announcement = Announcement.objects.filter(pk=pk).select_related(
            "building"
        ).first()

        if not announcement:
            return Response(
                {"detail": "اطلاعیه پیدا نشد."},
                status=status.HTTP_404_NOT_FOUND
            )

        membership = BuildingMembership.objects.filter(
            building=announcement.building,
            user=request.user,
            is_active=True,
            role__in=[
                BuildingMembership.Role.MANAGER,
                BuildingMembership.Role.BLOCK_MANAGER,
            ]
        ).first()

        if not membership:
            return Response(
                {"detail": "شما اجازه انتشار این اطلاعیه را ندارید."},
                status=status.HTTP_403_FORBIDDEN
            )

        if announcement.is_published:
            return Response(
                {"detail": "این اطلاعیه قبلاً منتشر شده است."},
                status=status.HTTP_400_BAD_REQUEST
            )

        with transaction.atomic():
            announcement.is_published = True
            announcement.publish_at = timezone.now()
            announcement.save(update_fields=["is_published", "publish_at"])

            members = BuildingMembership.objects.filter(
                building=announcement.building,
                is_active=True
            ).exclude(user=request.user)

            for member in members:
                Notification.objects.create(
                    recipient=member.user,
                    building=announcement.building,
                    notification_type=Notification.NotificationType.ANNOUNCEMENT,
                    title="اطلاعیه جدید",
                    message=f"اطلاعیه جدیدی با عنوان «{announcement.title}» منتشر شد."
                )

        return Response(
            {"detail": "اطلاعیه با موفقیت منتشر شد."},
            status=status.HTTP_200_OK
        )
