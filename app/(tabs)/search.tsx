import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import { useRouter } from 'expo-router';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { fetchMovies } from '@/services/api';
import useFetch from '@/hooks/useFetch';
import MovieCard from '@/components/MovieCard';
import { icons } from '@/constants/icons';
import SearchBar from '@/components/SearchBar';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const tabBarHeight = useBottomTabBarHeight();

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError,
        refetch: loadMovies,
        reset
    } = useFetch(() => fetchMovies({ query: searchQuery }), false);

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                await loadMovies();
            } else {
                reset();
            }
        }, 500)

        return () => clearTimeout(timeoutId)
    }, [searchQuery])


    return (
        <View className='flex-1 bg-primary'>
            <Image
                source={images.bg}
                className="absolute w-full z-0"
                resizeMode='cover'
            />

            <FlatList
                data={movies}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <MovieCard {...item} />
                )}
                numColumns={3}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: tabBarHeight + 20,
                    paddingHorizontal: 20
                }}
                columnWrapperStyle={{
                    gap: 16,
                    marginBottom: 16,
                }}

                ListHeaderComponent={
                    <>
                        <View className='w-full flex-row justify-center mt-20 items-center'>
                            <Image
                                source={icons.logo}
                                className='w-12 h-10'
                            />

                        </View>
                        <View className='my-5'>
                            <SearchBar
                                placeholder='Search movies...'
                                value={searchQuery}
                                onChangeText={(text: string) => setSearchQuery(text)}
                            />

                        </View>

                        {
                            moviesLoading && (
                                <ActivityIndicator size='large' color='#0000ff' className="mt-10 self-center" />
                            )
                        }

                        {
                            moviesError && (
                                <Text className='text-red-500 px-5 my-3'>Error: {moviesError?.message}</Text>
                            )
                        }

                        {
                            !moviesLoading && !moviesError && searchQuery.trim() && movies?.length > 0 && (
                                <Text className='text-lg text-white font-bold mb-3'>Search Results for
                                    <Text className='text-accent'> {`'${searchQuery}'`}</Text>
                                </Text>
                            )
                        }
                    </>
                }

                ListEmptyComponent={
                    !moviesLoading && !moviesError ? (
                        <View className='mt-10 px-5'>
                            <Text className='text-center text-gray-500'>{searchQuery.trim() ? 'No movies found' : 'Search for a movie'}</Text>
                        </View>
                    ) : null
                }
            />
        </View>
    )
}

export default Search