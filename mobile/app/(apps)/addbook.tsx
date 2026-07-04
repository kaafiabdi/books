import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState("");

  const handleAddBook = async () => {
    const token = await AsyncStorage.getItem("token");
    try {
      const { data } = await axios.post(
        "http://192.168.100.9:7000/api/book/register",
        {
          title,
          caption,
          rating,
          image,
        },{
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      );

      console.log("SUCCESS:", data);

      setTitle("");
      setCaption("");
      setRating("");
      setImage("");
    } catch (err) {
      console.log("ERROR RESPONSE:", err?.response?.data);
      console.log("ERROR MESSAGE:", err?.message);
      console.log("FULL ERROR:", err);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header */}
        <View className="px-6 pt-8 pb-6">
          <Text className="text-3xl font-bold text-gray-900">
            Add New Book
          </Text>

          <Text className="text-base text-gray-600 mt-2">
            Share your favorite book with the community
          </Text>
        </View>

        <View className="px-6">
          {/* Title */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Title
            </Text>

            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Enter book title"
              placeholderTextColor="#9CA3AF"
              className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900"
            />
          </View>

          {/* Caption */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Caption
            </Text>

            <TextInput
              value={caption}
              onChangeText={setCaption}
              placeholder="Write a description about the book"
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900 min-h-[120px]"
            />
          </View>

          {/* Rating */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Rating
            </Text>

            <TextInput
              value={rating}
              onChangeText={setRating}
              placeholder="Rate the book (0 - 5)"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900"
            />
          </View>

          {/* Image */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Book Cover Image URL
            </Text>

            <TextInput
              value={image}
              onChangeText={setImage}
              placeholder="Paste image URL"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900"
            />
          </View>

          {/* Preview */}
          {(title || caption || rating || image) && (
            <View className="bg-blue-50 border border-blue-100 rounded-3xl p-5 mb-8">
              <Text className="text-blue-600 font-semibold mb-4">
                Book Preview
              </Text>

              <View className="flex-row">
                <Image
                  source={{
                    uri:
                      image?.trim() ||
                      "https://picsum.photos/200/300",
                  }}
                  style={{
                    width: 90,
                    height: 130,
                    borderRadius: 12,
                    backgroundColor: "#E5E7EB",
                  }}
                  resizeMode="cover"
                  onError={(e) => {
                    console.log(
                      "IMAGE ERROR:",
                      e.nativeEvent
                    );
                  }}
                />

                <View className="flex-1 ml-4">
                  <Text className="text-lg font-bold text-gray-900">
                    {title || "Book Title"}
                  </Text>

                  <Text
                    className="text-gray-600 mt-2"
                    numberOfLines={3}
                  >
                    {caption || "Book description preview"}
                  </Text>

                  <Text className="text-amber-500 font-bold mt-3">
                    ★ {rating || "0"}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Button */}
          <TouchableOpacity
            onPress={handleAddBook}
            activeOpacity={0.8}
            className="bg-blue-600 rounded-2xl py-4 items-center mb-4"
          >
            <Text className="text-white text-base font-bold">
              Add Book
            </Text>
          </TouchableOpacity>

          {/* Cancel */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-gray-100 rounded-2xl py-4 items-center"
          >
            <Text className="text-gray-700 font-semibold">
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddBook;