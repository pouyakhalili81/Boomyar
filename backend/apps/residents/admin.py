
from django.contrib import admin
from .models import UnitMembership


@admin.register(UnitMembership)
class UnitMembershipAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "unit",
        "relationship",
        "is_primary",
        "is_active",
        "start_date",
        "end_date",
    )

    list_filter = (
        "relationship",
        "is_primary",
        "is_active",
    )

    search_fields = (
        "user__username",
        "user__phone",
        "unit__number",
    )
