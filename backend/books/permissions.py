from rest_framework import permissions

class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Only book owner can edit or delete.
    """

    def has_object_permission(self, request, view, obj):

        # Allow read for everyone logged in
        if request.method in permissions.SAFE_METHODS:
            return True

        # ✅ FIXED — use user instead of owner
        return obj.user == request.user
