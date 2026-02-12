from rest_framework import generics
from .models import Book
from .serializers import BookSerializer
from .permissions import IsOwnerOrReadOnly
from rest_framework.permissions import IsAuthenticated


# ✅ List + Create Books
class BookListCreateView(generics.ListCreateAPIView):
    serializer_class = BookSerializer
    permission_classes = [IsAuthenticated]

    # Get only logged in user's books
    def get_queryset(self):
        return Book.objects.filter(user=self.request.user)

    # Save logged in user as book owner
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# ✅ Retrieve / Update / Delete Book
class BookDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = BookSerializer
    permission_classes = [IsAuthenticated, IsOwnerOrReadOnly]

    def get_queryset(self):
        return Book.objects.filter(user=self.request.user)
