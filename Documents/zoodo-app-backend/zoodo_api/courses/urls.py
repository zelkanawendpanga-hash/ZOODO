from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import ChauffeurViewSet, CourseViewSet

router = DefaultRouter()
router.register(r'chauffeurs', ChauffeurViewSet)
router.register(r'courses', CourseViewSet)

urlpatterns = router.urls