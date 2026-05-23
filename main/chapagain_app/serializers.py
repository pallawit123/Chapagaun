from rest_framework import serializers
from .models import Newspaper, Like, Comment, Share

class NewspaperSerializer(serializers.ModelSerializer):
    published_date = serializers.SerializerMethodField()
    like = serializers.SerializerMethodField()
    comment = serializers.SerializerMethodField()
    shares = serializers.SerializerMethodField()
    
    class Meta:
        model = Newspaper
        fields = ['id', 'title', 'author', 'created_at', 'category', 'featured_image', 'description', 
                  'updated_at', 'is_breaking_news', 'views', 'bookmark', 'published_date', 'like', 'comment', 'shares']
    
    def get_published_date(self, obj):
        return obj.published_date
    
    def get_like(self, obj):
        """Return formatted like count (e.g., 1.2k)"""
        count = obj.like
        if count >= 1000:
            return f"{count/1000:.1f}k".rstrip('0').rstrip('.')
        return str(count)
    
    def get_comment(self, obj):
        """Return formatted comment count"""
        count = obj.comment
        if count >= 1000:
            return f"{count/1000:.1f}k".rstrip('0').rstrip('.')
        return str(count)
    
    def get_shares(self, obj):
        """Return formatted shares count"""
        count = obj.shares
        if count >= 1000:
            return f"{count/1000:.1f}k".rstrip('0').rstrip('.')
        return str(count)