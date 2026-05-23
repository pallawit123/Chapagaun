from django.db import models
from django.utils import timezone
from django.contrib.humanize.templatetags.humanize import naturaltime

# Create your models here.
class Newspaper(models.Model):
    Category_choices = [
        ("local_news", "Local News"),
    ]
    
    title = models.CharField(max_length=1000)
    author = models.CharField(max_length=100, default="By Admin")
    created_at = models.DateTimeField(auto_now_add=True)
    category = models.CharField(max_length=50, choices=Category_choices, default="local_news")
    featured_image = models.ImageField(upload_to='images/', blank=True, null=True)
    description = models.TextField()
    updated_at = models.DateTimeField(auto_now=True)
    is_breaking_news = models.BooleanField(default=False)
    views = models.IntegerField(default=0)
    bookmark = models.IntegerField(default=0)
    is_hot_news = models.BooleanField(default=False)
    is_top_news = models.BooleanField(default=False)

    @property
    def published_date(self):
        return naturaltime(self.created_at)
    
    @property
    def like(self):
        """Count likes for this article"""
        return self.likes.count()
    
    @property
    def comment(self):
        """Count comments for this article"""
        return self.comments.count()
    
    @property
    def shares(self):
        """Count shares for this article"""
        return self.shares_count.count()

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Like(models.Model):
    """Track individual user likes on articles"""
    newspaper = models.ForeignKey(Newspaper, on_delete=models.CASCADE, related_name='likes')
    user_id = models.CharField(max_length=100, default='anonymous')  # Anonymous user ID
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('newspaper', 'user_id')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user_id} liked {self.newspaper.title}"


class Comment(models.Model):
    """Track individual user comments on articles"""
    newspaper = models.ForeignKey(Newspaper, on_delete=models.CASCADE, related_name='comments')
    user_id = models.CharField(max_length=100, default='anonymous')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user_id} commented on {self.newspaper.title}"


class Share(models.Model):
    """Track individual user shares on articles"""
    newspaper = models.ForeignKey(Newspaper, on_delete=models.CASCADE, related_name='shares_count')
    user_id = models.CharField(max_length=100, default='anonymous')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('newspaper', 'user_id')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user_id} shared {self.newspaper.title}"
