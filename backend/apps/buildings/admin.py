
from django.contrib import admin
from .models import Building, Block, Floor, Unit
from .models import Building, Block, Floor, Unit, BuildingMembership

@admin.register(Building)
class BuildingAdmin(admin.ModelAdmin):
    list_display = ("name", "city", "phone", "created_by", "is_active", "created_at")
    list_filter = ("is_active", "city", "province")
    search_fields = ("name", "address", "phone", "city")
    readonly_fields = ("created_at", "updated_at")


@admin.register(Block)
class BlockAdmin(admin.ModelAdmin):
    list_display = ("name", "building", "code", "is_active")
    list_filter = ("building", "is_active")
    search_fields = ("name", "code", "building__name")


@admin.register(Floor)
class FloorAdmin(admin.ModelAdmin):
    list_display = ("name", "number", "block")
    list_filter = ("block",)
    search_fields = ("name", "block__name")


@admin.register(Unit)
class UnitAdmin(admin.ModelAdmin):
    list_display = ("number", "floor", "area", "bedrooms", "status", "is_active")
    list_filter = ("status", "is_active", "floor__block")
    search_fields = ("number", "floor__block__name", "floor__block__building__name")


@admin.register(BuildingMembership)
class BuildingMembershipAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "building",
        "role",
        "block",
        "is_active",
        "joined_at",
    )

    list_filter = (
        "role",
        "building",
        "is_active",
    )

    search_fields = (
        "user__username",
        "user__phone",
        "building__name",
    )
