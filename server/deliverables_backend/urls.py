from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from users.views import CustomLoginView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('auth/login/', CustomLoginView.as_view()),
    path('auth/refresh/', TokenRefreshView.as_view()),
    path('users/', include('users.urls')),
    path('orders/', include('orders.urls')),
]
