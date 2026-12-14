
from django.contrib import admin
from .models import ChargeSetting, ChargePeriod, UnitCharge
from .models import ChargeSetting, ChargePeriod, UnitCharge, Payment

@admin.register(ChargeSetting)
class ChargeSettingAdmin(admin.ModelAdmin):
    list_display = (
        "building",
        "calculation_method",
        "default_amount",
        "due_day",
        "penalty_amount",
        "is_active",
    )
    list_filter = ("calculation_method", "is_active")
    search_fields = ("building__name",)


@admin.register(ChargePeriod)
class ChargePeriodAdmin(admin.ModelAdmin):
    list_display = ("title", "building", "year", "month", "created_at")
    list_filter = ("year", "month", "building")
    search_fields = ("title", "building__name")


@admin.register(UnitCharge)
class UnitChargeAdmin(admin.ModelAdmin):
    list_display = (
        "unit",
        "period",
        "amount",
        "paid_amount",
        "status",
        "due_date",
    )
    list_filter = ("status", "period__building", "period")
    search_fields = (
        "unit__number",
        "period__title",
        "period__building__name",
    )
    readonly_fields = ("created_at",)

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "charge",
        "paid_by",
        "amount",
        "method",
        "status",
        "tracking_code",
        "created_at",
    )

    list_filter = (
        "method",
        "status",
        "created_at",
    )

    search_fields = (
        "tracking_code",
        "paid_by__username",
        "paid_by__phone",
        "charge__unit__number",
    )

    readonly_fields = ("created_at",)
