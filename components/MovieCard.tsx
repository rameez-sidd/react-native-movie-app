import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native'
import React from 'react'
import { Movie } from '@/interfaces/interfaces'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons';

const { width } = Dimensions.get('window');
const GAP = 16; // Gap between columns
const COLUMNS = 3;
const CARD_WIDTH = ((width - 40) - (GAP * (COLUMNS - 1))) / COLUMNS;


const MovieCard = ({ id, poster_path, title, vote_average, release_date }: Movie) => {
    return (
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity style={{ width: CARD_WIDTH }}>
                <Image
                    source={{
                        uri: poster_path
                            ? `https://image.tmdb.org/t/p/w500${poster_path}`
                            : `https://placehold.co/600x400/1a1a1a/ffffff.png`
                    }}
                    style={{
                        width: '100%',
                        height: CARD_WIDTH * 1.5, // 2:3 aspect ratio
                        borderRadius: 8,
                    }}
                    resizeMode='cover'
                />
                <Text numberOfLines={1} className='text-sm font-bold text-white mt-2'>{title}</Text>

                <View className='flex-row items-center justify-start gap-x-1'>
                    <Image
                        source={icons.star}
                        className='size-4'
                    />
                    <Text className='text-xs text-white font-bold uppercase'>{Math.round(vote_average/2)}</Text>

                </View>

                <View className='flex-row items-center justify-between'>
                    <Text className='text-xs text-light-300 font-medium mt-1'>{release_date?.split('-')[0]}</Text>
                    {/* <Text className='text-xs text-light-300 font-medium mt-1 uppercase'>MOVIE</Text> */}

                </View>

            </TouchableOpacity>
        </Link>
    )
}

export default MovieCard