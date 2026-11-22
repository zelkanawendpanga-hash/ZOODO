from rest_framework import viewsets
from .models import Course, Chauffeur
from .serializers import CourseSerializer, ChauffeurSerializer

class CourseViewSet(viewsets.ModelViewSet): # <-- ModelViewSet pour POST, GET, PATCH
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

class ChauffeurViewSet(viewsets.ModelViewSet):
    queryset = Chauffeur.objects.all()
    serializer_class = ChauffeurSerializer