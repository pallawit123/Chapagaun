
from django.contrib import admin
from django.urls import include, path
from chapagain_app import views
from rest_framework.routers import DefaultRouter
from django.conf import settings
from django.conf.urls.static import static
router = DefaultRouter()
router.register(r'newspapers', views.NewspaperViewSet, basename='newspaper')
urlpatterns = [
    path('', include(router.urls)),
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/weather/', views.get_weather, name='get_weather'),
    path('api/search-location/', views.search_location, name='search_location'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)