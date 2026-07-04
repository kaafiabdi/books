import React, { useState ,useEffect} from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";



type Book = {
  _id?: string;
  title?: string;
  description?: string;
  image?: string;
  rating?: number;
  createdAt?: number;
  user?: {
    id?: number;
    username?: string;
  }
};

const Dashboard = () => {
  const [totalBooks, setTotalBooks] = useState(0);
  const [allbooks, setallbooks] = useState<Book[]>([]);


const handleDAShboard = async () => {
  const token = await AsyncStorage.getItem("token");
  try {
    const { data } = await axios.get("http://192.168.100.9:7000/api/allbooks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(data)
    setTotalBooks(data.totalBooks)
    setallbooks(data.books)
  } catch (err) {
    console.log('====================================');
    console.log(err);
    console.log('====================================');
  }
}
useEffect(() => {
  handleDAShboard();
}, []);
  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="px-5 pt-14 pb-6">
        <Text className="text-gray-500 text-base">
          Welcome Back 👋
        </Text>

        <Text className="text-3xl font-bold text-gray-900 mt-1">
          Book Library
        </Text>
      </View>

      {/* Search */}
      <View className="px-5 mb-6">
        <View className="bg-white rounded-2xl flex-row items-center px-4 py-3 border border-gray-200">
          <Ionicons
            name="search"
            size={20}
            color="#6B7280"
          />

          <TextInput
            placeholder="Search books..."
            className="flex-1 ml-3 text-base"
          />
        </View>
      </View>

      {/* Stats */}
      <View className="px-5 flex-row justify-between mb-6">
        <View className="bg-blue-600 rounded-3xl p-5 w-[48%]">
          <Text className="text-white text-sm">
            Total Books
          </Text>

          <Text className="text-white text-3xl font-bold mt-2">
            {totalBooks}
          </Text>
        </View>

        <View className="bg-purple-600 rounded-3xl p-5 w-[48%]">
          <Text className="text-white text-sm">
            Top Rated
          </Text>

          <Text className="text-white text-3xl font-bold mt-2">
            24
          </Text>
        </View>
      </View>

      {/* Featured Book */}
      <View className="px-5 mb-8">
        <Text className="text-xl font-bold text-gray-900 mb-4">
          Featured Book
        </Text>

        <View className="bg-white rounded-3xl p-4 border border-gray-200">
          <Image
            source={{
              uri: "https://picsum.photos/300/400",
            }}
            className="w-full h-52 rounded-2xl"
          />

          <Text className="text-xl font-bold text-gray-900 mt-4">
            Atomic Habits
          </Text>

          <Text
            className="text-gray-600 mt-2"
            numberOfLines={2}
          >
            Tiny changes, remarkable results. An easy
            and proven way to build good habits.
          </Text>

          <View className="flex-row items-center mt-3">
            <Text className="text-amber-500 font-bold text-lg">
              ★ 4.9
            </Text>
          </View>
        </View>
      </View>

      {/* Recent Books */}
      <View className="px-5 pb-10">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900">
            Recent Books
          </Text>

          <TouchableOpacity>
            <Text className="text-blue-600 font-semibold">
              See All
            </Text>
          </TouchableOpacity>
        </View>

        {allbooks.map((book, index) => (
          <TouchableOpacity
            key={book._id ?? `book-${index}`}
            className="bg-white rounded-[24px] p-4 mb-4 border border-gray-100 shadow-sm"
            activeOpacity={0.9}
          >
            <View className="flex-row items-start">
              <Image
                source={{
                  uri: book.image || "https://picsum.photos/300/400",
                }}
                className="w-24 h-32 rounded-[20px]"
              />

              <View className="flex-1 ml-4">
                <View className="flex-row items-center justify-between">
                  <Text
                    className="text-lg font-bold text-gray-900 flex-1"
                    numberOfLines={1}
                  >
                    {book.title || "Untitled Book"}
                  </Text>

                
                </View>

                <Text className="text-gray-500 mt-2 text-sm" numberOfLines={3}>
                  {book.description || "A captivating read waiting to be discovered."}
                </Text>

                <View className="flex-row items-center justify-between mt-4">
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text className="text-amber-500 font-semibold ml-1">
                      {book.rating || "0"}
                    </Text>
                  </View>

                
                </View>
              </View>
            </View>

            <View className="mt-4 pt-4 border-t border-gray-100 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-blue-500 items-center justify-center">
                  <Text className="text-white font-bold">J</Text>
                </View>

                <View className="ml-3">
                  <Text className="font-semibold text-gray-900">{book.user?.username || "Unknown Author"}</Text>
                  <Text className="text-gray-400 text-xs">Author</Text>
                </View>
              </View>

              <View className="items-end">
                <Text className="text-gray-400 text-xs">Published</Text>
                <Text className="text-gray-600 text-sm font-medium">
                  {book.createdAt ? new Date(book.createdAt).toLocaleDateString() : "N/A"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default Dashboard;