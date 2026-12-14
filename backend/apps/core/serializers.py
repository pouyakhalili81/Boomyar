
from rest_framework import serializers
from .models import Announcement


class AnnouncementSerializer(serializers.ModelSerializer):
    priority_display = serializers.CharField(
        source="get_priority_display",
        read_only=True
    )
    building_name = serializers.CharField(
        source="building.name",
        read_only=True
    )
    created_by_name = serializers.SerializerMethodField()

    class Meta:
        model = Announcement
        fields = [
            "id",
            "building",
            "building_name",
            "created_by",
            "created_by_name",
            "title",
            "content",
            "priority",
            "priority_display",
            "is_published",
            "publish_at",
            "expires_at",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "created_by",
            "created_at",
        ]

    def get_created_by_name(self, obj):
        return obj.created_by.get_full_name() or obj.created_by.username
