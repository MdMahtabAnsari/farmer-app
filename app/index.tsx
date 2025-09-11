import { farmerService } from "@/appwrite/farmer";
import { AuthContext } from "@/context/auth.context";
import { useLoggedIn } from "@/hooks/useLoggedIn";
import { FarmerSchema, FarmerSchemaType, panCard as panCardSchema } from "@/lib/schema/farmer.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import DateTimePicker from '@react-native-community/datetimepicker';
import { ImagePickerAsset, launchImageLibraryAsync, requestMediaLibraryPermissionsAsync } from "expo-image-picker";
import { useRouter } from "expo-router";
import moment from "moment";
import { useContext, useState, useEffect, useCallback} from "react";
import { Controller, useForm } from "react-hook-form";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Button, Form, H2, H6, Image, Input, ScrollView, TextArea, YStack } from "tamagui";
import { useDebounceCallback } from 'usehooks-ts'


export default function Dashboard() {
  useLoggedIn();
  const { authService } = useContext(AuthContext);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    setValue,
    watch,
    reset,
    setError
  } = useForm<FarmerSchemaType>({
    resolver: zodResolver(FarmerSchema),
    defaultValues: {
      name: undefined,
      mobile: undefined,
      address: undefined,
      panCard: undefined,
      district: undefined,
      farmingType: undefined,
      toolUsed: undefined,
      employeeId: undefined,
      feedback: undefined,
      bankLoanTaken: false,
      repayingLoan: false,
      ownPersonalFarm: false,
      needPesticides: false,
      farmArea: undefined,
      dateOfCollection: undefined,
      media: undefined,
    },
    mode: "onChange",
  });

  const panCard = watch("panCard");

  const [isPanExists, setIsPanExists] = useState<boolean>(false);
  const [debouncedPanCard, setDebouncedPanCard] = useState<string>(panCard);
  const debouncedPanCradCheck = useDebounceCallback(setDebouncedPanCard, 500);

  useEffect(() => {
    debouncedPanCradCheck(panCard);
  }, [debouncedPanCradCheck, panCard]);


  const isPanCardExists = useCallback(async (panCard: string) => {
    const isValidFormat = panCardSchema.safeParse(panCard).success;
    if (!isValidFormat) {
      setIsPanExists(false);
      return;
    }
    try {
      const exists = await farmerService.isPanCardExists(panCard);
      if (exists) {
        setError("panCard", { type: "manual", message: "PAN Card already exists" });
      }
      setIsPanExists(exists);
    }
    catch (error) {
      console.error("Error checking PAN card existence:", error);
      setIsPanExists(false);
    }
  }, [setError]);

  useEffect(() => {
    isPanCardExists(debouncedPanCard);
  }, [debouncedPanCard, isPanCardExists]);

  const onSubmit = useCallback(async (data: FarmerSchemaType) => {
    try {
      const response = await farmerService.createFarmer(data);
      console.log("Farmer created successfully:", response);
      reset();
    } catch (error) {
      console.error("Error creating farmer:", error);
    }
  }, [reset]);


  const prepareNativeFile = useCallback((file: ImagePickerAsset) => {
    return {
      name: file.fileName || "image.jpg",
      type: file.mimeType || "image/jpeg",
      size: file.fileSize || 0,
      uri: file.uri,
    };
  }, []);

  const handleImagePicker = useCallback(async () => {
    try {
      const { status } = await requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access media library is required!");
        return;
      }
      const result = await launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets.length > 0) {
        const selectedMedia = result.assets[0];
        if (!selectedMedia.uri) {
          alert("Image selection failed. Please try again.");
          return;
        }
        const file = prepareNativeFile(selectedMedia);
        setValue("media", file);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
      alert("Something went wrong while picking the image." + ` Error: ${errorMessage}`);
    }
  }, [prepareNativeFile, setValue]);


  const handleLogout = useCallback(async () => {
    try {
      await authService.logout();
      console.log("Logged out successfully");
      router.push("/signin");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  }, [authService, router]);

  return (
    <ScrollView contentContainerStyle={{ paddingVertical: 30, paddingHorizontal: 20 }}>
      <YStack gap={25} alignItems="center">
        <H2>Farmer Details</H2>
        <Form width="100%" gap={20}>
          {[
            { name: "name", placeholder: "Name" },
            { name: "mobile", placeholder: "Mobile" },
            { name: "panCard", placeholder: "PAN Card" },
            { name: "district", placeholder: "District" },
            { name: "farmingType", placeholder: "Farming Type" },
            { name: "toolUsed", placeholder: "Tool Used" },
            { name: "employeeId", placeholder: "Employee ID" }
          ].map(({ name, placeholder }) => (
            <Controller
              key={name}
              control={control}
              name={name as keyof FarmerSchemaType}
              render={({ field: { onChange, onBlur, value } }) => (
                <>
                  <Input
                    placeholder={placeholder}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value !== undefined ? String(value) : ""}
                    size="$4"
                    borderRadius="$4"
                  />
                  {errors[name as keyof FarmerSchemaType] && (
                    <H6 color="red">{errors[name as keyof FarmerSchemaType]?.message as string}</H6>
                  )}
                </>
              )}
            />
          ))}

          <Controller
            control={control}
            name="farmArea"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Input
                  placeholder="Farm Area"
                  onBlur={onBlur}
                  keyboardType="numeric"
                  onChangeText={(text) => onChange(Number(text))}
                  value={value !== undefined ? String(value) : ""}
                  size="$4"
                  borderRadius="$4"
                />
                {errors.farmArea && <H6 color="red">{errors.farmArea.message}</H6>}
              </>
            )}
          />

          <Controller
            control={control}
            name="address"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextArea
                  placeholder="Address"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  size="$4"
                  borderRadius="$4"
                />
                {errors.address && <H6 color="red">{errors.address.message}</H6>}
              </>
            )}
          />

          <Controller
            control={control}
            name="feedback"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextArea
                  placeholder="Feedback"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  size="$4"
                  borderRadius="$4"
                />
                {errors.feedback && <H6 color="red">{errors.feedback.message}</H6>}
              </>
            )}
          />

          {/* Checkboxes */}
          {[
            { name: "bankLoanTaken", label: "Bank Loan Taken" },
            { name: "repayingLoan", label: "Repaying Loan" },
            { name: "ownPersonalFarm", label: "Own Personal Farm" },
            { name: "needPesticides", label: "Need Pesticides" }
          ].map(({ name, label }) => (
            <Controller
              key={name}
              control={control}
              name={name as keyof FarmerSchemaType}
              render={({ field: { onChange, value } }) => (
                <>
                  <BouncyCheckbox
                    isChecked={!!value}
                    onPress={(newValue) => onChange(newValue)}
                    text={label}
                    fillColor="#007aff"
                    unFillColor="#fff"
                    iconStyle={{ borderColor: "#007aff" }}
                    textStyle={{ textDecorationLine: "none" }}
                  />
                  {errors[name as keyof FarmerSchemaType] && (
                    <H6 color="red">{errors[name as keyof FarmerSchemaType]?.message as string}</H6>
                  )}
                </>
              )}
            />
          ))}

          <Controller
            control={control}
            name="dateOfCollection"
            render={({ field: { onChange, value } }) => (
              <>
                <Button borderRadius="$4" onPress={() => setShowDatePicker(true)}>
                  {value ? moment(value, "DD-MM-YYYY").format("DD-MM-YYYY") : "Select Date"}
                </Button>
                {showDatePicker && (
                  <DateTimePicker
                    value={
                      value
                        ? moment(value, "DD-MM-YYYY").isValid()
                          ? moment(value, "DD-MM-YYYY").toDate()
                          : new Date()
                        : new Date()
                    }
                    mode="date"
                    display="default"
                    is24Hour
                    onTouchCancel={() => setShowDatePicker(false)}
                    onChange={(event, selectedDate) => {
                      if (selectedDate) {
                        const formatted = moment(selectedDate).format("DD-MM-YYYY");
                        onChange(formatted);
                      }
                      setShowDatePicker(false);
                    }}
                  />
                )}
                {errors.dateOfCollection && <H6 color="red">{errors.dateOfCollection.message}</H6>}
              </>
            )}
          />

          <Controller
            control={control}
            name="media"
            render={({ field: { value } }) => (
              <YStack gap={10} alignItems="center">
                {value?.uri && (
                  <Image
                    source={{ uri: value.uri }}
                    style={{ width: 120, height: 120, borderRadius: 10 }}
                  />
                )}
                <Button onPress={handleImagePicker} borderRadius="$4">
                  {value ? "Image Selected" : "Select Image"}
                </Button>
              </YStack>
            )}
          />
          {errors.media && <H6 color="red">{errors.media.message}</H6>}

          {/* Action Buttons */}
          <YStack gap={12}>
            <Form.Trigger asChild disabled={!isValid || isSubmitting}>
              <Button theme="active" borderRadius="$4" onPress={handleSubmit(onSubmit)} disabled={isPanExists || isSubmitting || !isValid}>
                Submit
              </Button>
            </Form.Trigger>

            <Form.Trigger asChild>
              <Button theme="blue" borderRadius="$4" onPress={handleLogout}>
                Logout
              </Button>
            </Form.Trigger>
          </YStack>
        </Form>
      </YStack>
    </ScrollView>
  );
}
