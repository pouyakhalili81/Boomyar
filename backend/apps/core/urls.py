
from django.urls import path
from .views import AnnouncementListView, AnnouncementPublishView

urlpatterns = [
    path(
        "announcements/",
        AnnouncementListView.as_view(),
        name="announcement-list"
    ),
    path(
        "announcements/<int:pk>/publish/",
        AnnouncementPublishView.as_view(),
        name="announcement-publish"
    ),
]
