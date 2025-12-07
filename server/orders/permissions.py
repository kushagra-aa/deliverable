from rest_framework.permissions import BasePermission


class IsBusinessOrAdmin(BasePermission):
    message = "Only Business or Admin users can perform this action."

    def has_permission(self, request, view):
        # SAFE_METHODS: GET, HEAD, OPTIONS -> everybody with auth can view
        if request.method in ('GET', 'HEAD', 'OPTIONS'):
            return True

        # POST indicates creation of orders -> restrict
        if request.method == 'POST':
            return request.user.role in ['BUSINESS', 'ADMIN']

        return True


class IsDriver(BasePermission):
    message = "Only drivers can perform this action."

    def has_permission(self, request, view):
        return request.user.role == "DRIVER"
