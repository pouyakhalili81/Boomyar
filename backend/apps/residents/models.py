
from django.conf import settings
from django.db import models


class UnitMembership(models.Model):

    class Relationship(models.TextChoices):
        OWNER = "owner", "مالک"
        TENANT = "tenant", "مستأجر"
        RESIDENT = "resident", "ساکن"
        FAMILY = "family", "عضو خانواده"

    unit = models.ForeignKey(
        "buildings.Unit",
        on_delete=models.CASCADE,
        related_name="memberships",
        verbose_name="واحد"
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="unit_memberships",
        verbose_name="کاربر"
    )

    relationship = models.CharField(
        max_length=10,
        choices=Relationship.choices,
        verbose_name="نوع ارتباط"
    )

    is_primary = models.BooleanField(
        default=False,
        verbose_name="شخص اصلی واحد"
    )

    start_date = models.DateField(
        null=True,
        blank=True,
        verbose_name="تاریخ شروع"
    )

    end_date = models.DateField(
        null=True,
        blank=True,
        verbose_name="تاریخ پایان"
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="فعال"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="تاریخ ثبت"
    )

    class Meta:
        verbose_name = "عضویت در واحد"
        verbose_name_plural = "اعضای واحدها"
        constraints = [
            models.UniqueConstraint(
                fields=["unit", "user"],
                name="unique_user_per_unit"
            )
        ]

    def __str__(self):
        return f"{self.user} - {self.unit}"
