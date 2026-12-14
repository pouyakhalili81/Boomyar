
from django.contrib import admin
from .models import Announcement


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "building",
        "priority",
        "is_published",
        "publish_at",
        "expires_at",
        "created_at",
    )

    list_filter = (
        "priority",
        "is_published",
        "building",
    )

    search_fields = (
        "title",
        "content",
        "building__name",
    )

    readonly_fields = ("created_at",)
