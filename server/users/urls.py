from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, MeView

router = DefaultRouter()
router.register('', UserViewSet)

urlpatterns = [
    path('me/', MeView.as_view()),
    path('', include(router.urls)),
]
