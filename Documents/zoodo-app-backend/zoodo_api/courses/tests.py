from rest_framework.test import APITestCase

from .models import Chauffeur, Course


class CourseUpdateTests(APITestCase):
    def test_driver_can_accept_course(self):
        chauffeur = Chauffeur.objects.create(
            nom='Test Chauffeur',
            telephone='70000000',
            immatriculation='BF-000-AA',
        )
        course = Course.objects.create(
            client_nom='Test Client',
            depart='Ouagadougou, Centre',
            arrivee='Ouagadougou, Zogona',
            prix=1500,
        )

        response = self.client.patch(
            f'/api/courses/{course.id}/',
            {'statut': 'acceptee', 'chauffeur': chauffeur.id},
            format='json',
        )

        self.assertEqual(response.status_code, 200)
        course.refresh_from_db()
        self.assertEqual(course.statut, 'acceptee')
        self.assertEqual(course.chauffeur_id, chauffeur.id)
