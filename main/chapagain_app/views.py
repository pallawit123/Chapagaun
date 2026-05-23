from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework import status
import uuid
import requests
from .models import Newspaper, Like, Comment, Share
from .serializers import NewspaperSerializer

class NewspaperViewSet(viewsets.ModelViewSet):
    queryset = Newspaper.objects.all()
    serializer_class = NewspaperSerializer
    
    def get_user_id(self, request):
        """Get or generate anonymous user ID from query parameter"""
        user_id = request.query_params.get('user_id')
        if not user_id:
            user_id = str(uuid.uuid4())
        return user_id
    
    @action(detail=False, methods=['get'])
    def local_news(self, request):
        """Get all local news articles"""
        articles = Newspaper.objects.filter(category='local_news')
        serializer = self.get_serializer(articles, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def breaking_news(self, request):
        """Get breaking news articles"""
        articles = Newspaper.objects.filter(is_breaking_news=True)
        serializer = self.get_serializer(articles, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        """Toggle like on an article"""
        article = self.get_object()
        user_id = self.get_user_id(request)
        
        like_obj, created = Like.objects.get_or_create(newspaper=article, user_id=user_id)
        
        if not created:
            # User already liked, so remove the like
            like_obj.delete()
            return Response({'status': 'unliked', 'likes': article.like})
        
        return Response({'status': 'liked', 'likes': article.like})
    
    @action(detail=True, methods=['post'])
    def comment(self, request, pk=None):
        """Add a comment to an article"""
        article = self.get_object()
        user_id = self.get_user_id(request)
        
        # Create new comment (users can comment multiple times)
        Comment.objects.create(newspaper=article, user_id=user_id)
        
        return Response({'status': 'commented', 'comments': article.comment})
    
    @action(detail=True, methods=['post'])
    def share(self, request, pk=None):
        """Toggle share on an article"""
        article = self.get_object()
        user_id = self.get_user_id(request)
        
        share_obj, created = Share.objects.get_or_create(newspaper=article, user_id=user_id)
        
        if not created:
            # User already shared, so remove the share
            share_obj.delete()
            return Response({'status': 'unshared', 'shares': article.shares})
        
        return Response({'status': 'shared', 'shares': article.shares})


from rest_framework.viewsets import ViewSet
from rest_framework.decorators import api_view

@api_view(['GET'])
def get_weather(request):
    """
    Fetch weather data from OpenMeteo API
    Query params: latitude, longitude, location_name
    """
    try:
        latitude = request.query_params.get('latitude')
        longitude = request.query_params.get('longitude')
        location_name = request.query_params.get('location_name', 'Unknown Location')
        
        if not latitude or not longitude:
            return Response(
                {'error': 'Missing latitude or longitude'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Call OpenMeteo API
        api_url = f'https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&temperature_unit=celsius'
        
        response = requests.get(api_url, timeout=10)
        
        if response.status_code != 200:
            return Response(
                {'error': 'Failed to fetch weather data from API'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
        weather_data = response.json()
        
        return Response({
            'location': location_name,
            'current': weather_data.get('current'),
            'hourly': weather_data.get('hourly'),
            'daily': weather_data.get('daily'),
            'timezone': weather_data.get('timezone')
        })
    
    except requests.exceptions.RequestException as e:
        return Response(
            {'error': f'API request failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    except Exception as e:
        return Response(
            {'error': f'An error occurred: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def search_location(request):
    """
    Search for a location using OpenMeteo Geocoding API
    Query params: location_name
    """
    try:
        location_name = request.query_params.get('location_name')
        
        if not location_name:
            return Response(
                {'error': 'Missing location_name parameter'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Call OpenMeteo Geocoding API
        api_url = f'https://geocoding-api.open-meteo.com/v1/search?name={location_name}&count=1&language=en&format=json'
        
        response = requests.get(api_url, timeout=10)
        
        if response.status_code != 200:
            return Response(
                {'error': 'Failed to search location'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
        data = response.json()
        
        if not data.get('results'):
            return Response(
                {'error': 'Location not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        results = data.get('results', [])
        formatted_results = [
            {
                'latitude': r.get('latitude'),
                'longitude': r.get('longitude'),
                'name': r.get('name'),
                'country': r.get('country'),
                'admin1': r.get('admin1'),
            }
            for r in results
        ]
        
        return Response({'results': formatted_results})
    
    except requests.exceptions.RequestException as e:
        return Response(
            {'error': f'API request failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    except Exception as e:
        return Response(
            {'error': f'An error occurred: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )