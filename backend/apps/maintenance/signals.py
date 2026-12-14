
from django.db.models.signals import pre_save, post_save
from django.dispatch import receiver
from django.db.models import Q

from .models import MaintenanceRequest
from apps.notifications.models import Notification
from apps.buildings.models import BuildingMembership


@receiver(pre_save, sender=MaintenanceRequest)
def remember_old_status(sender, instance, **kwargs):
    if instance.pk:
        instance._old_status = (
            sender.objects.filter(pk=instance.pk)
            .values_list("status", flat=True)
            .first()
        )
    else:
        instance._old_status = None


@receiver(post_save, sender=MaintenanceRequest)
def create_maintenance_notifications(sender, instance, created, **kwargs):

    building = instance.unit.floor.block.building

    if created:
        managers = BuildingMembership.objects.filter(
            building=building,
            is_active=True,
        ).filter(
            Q(role=BuildingMembership.Role.MANAGER) |
            Q(
                role=BuildingMembership.Role.BLOCK_MANAGER,
                block=instance.unit.floor.block,
            )
        ).exclude(user=instance.reported_by)

        for membership in managers:
            Notification.objects.create(
                recipient=membership.user,
                building=building,
                notification_type=Notification.NotificationType.MAINTENANCE,
                title="درخواست تعمیرات جدید",
                message=f"درخواست جدیدی با عنوان «{instance.title}» ثبت شده است.",
                maintenance_request=instance,
            )

    else:
        old_status = getattr(instance, "_old_status", None)

        if old_status and old_status != instance.status:
            Notification.objects.create(
                recipient=instance.reported_by,
                building=building,
                notification_type=Notification.NotificationType.MAINTENANCE,
                title="تغییر وضعیت درخواست تعمیرات",
                message=(
                    f"وضعیت درخواست «{instance.title}» "
                    f"به «{instance.get_status_display()}» تغییر کرد."
                ),
                maintenance_request=instance,
            )
