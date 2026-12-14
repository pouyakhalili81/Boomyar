
from django.contrib import admin
from .models import (
    MaintenanceRequest,
    MaintenanceImage,
    MaintenanceHistory,
)


@admin.register(MaintenanceRequest)
class MaintenanceRequestAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "unit",
        "reported_by",
        "category",
        "priority",
        "status",
        "assigned_to",
        "created_at",
    )

    list_filter = (
        "category",
        "priority",
        "status",
        "created_at",
    )

    search_fields = (
        "title",
        "description",
        "reported_by__username",
        "unit__number",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
        "completed_at",
    )

@admin.register(MaintenanceImage)
class MaintenanceImageAdmin(admin.ModelAdmin):
    list_display = ("request", "uploaded_at")
    search_fields = ("request__title",)


@admin.register(MaintenanceHistory)
class MaintenanceHistoryAdmin(admin.ModelAdmin):
    list_display = (
        "request",
        "changed_by",
        "old_status",
        "new_status",
        "created_at",
    )

    list_filter = ("old_status", "new_status", "created_at")
    search_fields = ("request__title", "note")
    readonly_fields = ("created_at",)
