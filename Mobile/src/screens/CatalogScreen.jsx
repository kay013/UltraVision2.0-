import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useContentStore } from '../store/contentStore';
import { ContentCard } from '../components/ContentCard';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../components/LoadingState';

export const CatalogScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  
  const {
    content,
    isLoading,
    error,
    hasMore,
    page,
    fetchContent,
    searchContent,
    clearError,
  } = useContentStore();

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchContent(searchQuery);
    } else {
      fetchContent();
    }
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      fetchContent(page + 1);
    }
  };

  const handleContentPress = (item) => {
    navigation.navigate('Content', { contentId: item.id });
  };

  const renderContent = () => {
    if (isLoading && content.length === 0) {
      return <LoadingSpinner />;
    }

    if (error) {
      return (
        <ErrorMessage
          message={error}
          retry={() => {
            clearError();
            fetchContent();
          }}
        />
      );
    }

    if (content.length === 0) {
      return (
        <EmptyState
          icon="video-library"
          title="Nenhum conteúdo"
          subtitle="Tente modificar sua busca"
        />
      );
    }

    return (
      <FlatList
        data={content}
        renderItem={({ item }) => (
          <ContentCard item={item} onPress={handleContentPress} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isLoading && content.length > 0 ? <LoadingSpinner /> : null
        }
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>UltraVision</Text>
          <TouchableOpacity
            onPress={() => setShowSearch(!showSearch)}
            style={styles.searchButton}
          >
            <MaterialIcons
              name={showSearch ? 'close' : 'search'}
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {showSearch && (
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={20} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar conteúdo..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            {searchQuery ? (
              <TouchableOpacity
                onPress={() => {
                  setSearchQuery('');
                  fetchContent();
                }}
              >
                <MaterialIcons name="clear" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            ) : null}
          </View>
        )}
      </View>

      {renderContent()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    backgroundColor: '#111827',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  searchButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 8,
    color: '#fff',
    fontSize: 14,
  },
  row: {
    justifyContent: 'space-between',
  },
  listContent: {
    paddingVertical: 8,
  },
});
