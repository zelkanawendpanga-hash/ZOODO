from django.db import models


class Chauffeur(models.Model):
    nom = models.CharField(max_length=100)
    telephone = models.CharField(max_length=20)
    immatriculation = models.CharField(max_length=20)
    disponible = models.BooleanField(default=True)

    def __str__(self):
        """
    Description:

    Parameters
    ----------
    :param self: INSERT DESCRIPTION
    :type self: type

    .
    """
        return self.nom


class Course(models.Model):
    STATUT_CHOICES = [
        ('en_attente', 'En attente'),
        ('acceptee', 'Acceptée'),
        ('en_cours', 'En cours'),
        ('terminee', 'Terminée'),
    ]

    client_nom = models.CharField(max_length=100)
    depart = models.CharField(max_length=255)
    arrivee = models.CharField(max_length=255)
    prix = models.DecimalField(max_digits=10, decimal_places=2)
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES, default='en_attente')
    chauffeur = models.ForeignKey(Chauffeur, on_delete=models.SET_NULL, null=True, blank=True)
    date_creation = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        """
    Description:

    Parameters
    ----------
    :param self: INSERT DESCRIPTION
    :type self: type

    .
    """
        return f"Course de {self.client_nom}"