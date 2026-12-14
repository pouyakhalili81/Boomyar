from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    fieldsets = UserAdmin.fieldsets + (
        ("اطلاعات تکمیلی", {
            "fields": (
                "phone",
                "avatar",
                "is_phone_verified",
            )
        }),
    )

    list_display = (
        "username",
        "phone",
        "first_name",
        "last_name",
        "is_staff",
        "is_phone_verified",
    )