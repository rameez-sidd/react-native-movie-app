import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import useFetch from "@/hooks/useFetch";
import { fetchMovies } from "@/services/api";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";


const HomeScreen = () => {
    const router = useRouter();
    const tabBarHeight = useBottomTabBarHeight();

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError
    } = useFetch(() => fetchMovies({ query: '' }));



    return (
        <View className="flex-1 bg-primary">
            <Image
                source={images.bg}
                className="absolute w-full z-0"
                resizeMode='cover'
            />
            <ScrollView className="flex-1" style={{paddingHorizontal: 20}} showsVerticalScrollIndicator={false} contentContainerStyle={{ minHeight: '100%', paddingBottom: 10 }}>
                <Image
                    source={icons.logo}
                    className="w-12 h-10 mt-20 mb-5 mx-auto"
                />
                {
                    moviesLoading ? (
                        <ActivityIndicator size='large' color='#0000ff' className="mt-10 self-center" />
                    ) : (
                        moviesError ? (
                            <Text className='text-red-500 px-5 my-3'>Error: {moviesError?.message}</Text>
                        ) : (
                            <View className="flex-1 mt-5">
                                <SearchBar
                                    onPress={() => router.push('/search')}
                                    placeholder="Search for a movie"
                                />
                                <>
                                    <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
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
                                        }}
                                        columnWrapperStyle={{
                                            gap: 16,
                                            marginBottom: 16,
                                        }}
                                        scrollEnabled={false}
                                    />
                                </>
                            </View>
                        )
                    )
                }


            </ScrollView>
        </View>
    );
}

export default HomeScreen;