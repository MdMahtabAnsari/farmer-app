import { AuthContext } from "@/context/auth.context";
import { useLoggedIn } from "@/hooks/useLoggedIn";
import { AuthSchema, AuthSchemaType } from "@/lib/schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, ScrollView } from "react-native";
import { Button, Form, H2, H5, H6, Input, View } from "tamagui";

export default function SignUp() {
    useLoggedIn();
    const router = useRouter();
    const { authService } = useContext(AuthContext);

    const {
        control,
        handleSubmit,
        formState: { isValid, isSubmitting, errors },
    } = useForm<AuthSchemaType>({
        resolver: zodResolver(AuthSchema),
        defaultValues: {
            email: undefined,
            password: undefined,
        },
        mode: "onChange",
    });

    const onSubmit = async (data: AuthSchemaType) => {
        try {
            const response = await authService.createAccount(data);
            console.log("Sign up successful:", response);
            router.push("/signin");
        } catch (error) {
            console.error("Sign up failed:", error);
        }
    };

    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#e0f2e9", // soft green background
                padding: 20,
            }}
        >
            <View
                style={{
                    width: "90%",
                    backgroundColor: "white",
                    borderRadius: 20,
                    padding: 20,
                    alignItems: "center",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 4,
                    elevation: 5,
                    gap: 10,
                }}
            >
                <Image
                    source={{
                        uri: "https://agoraindia.in/wp-content/uploads/2025/01/WhatsApp_Image_2025-02-04_at_11.49.19_PM__1_-removebg-preview.png",
                    }}
                    style={{
                        width: 120,
                        height: 120,
                        resizeMode: "contain",
                        marginBottom: 10,
                    }}
                />
                <H2>Agora</H2>

                <Form style={{ width: "100%", gap: 10 }}>
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <Input
                                placeholder="Email"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                            />
                        )}
                    />
                    {errors.email && <H6 style={{ color: "red" }}>{errors.email.message}</H6>}

                    <Controller
                        control={control}
                        name="password"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <Input
                                placeholder="Password"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                                secureTextEntry
                            />
                        )}
                    />
                    {errors.password && (
                        <H6 style={{ color: "red" }}>{errors.password.message}</H6>
                    )}

                    <Form.Trigger asChild disabled={!isValid || isSubmitting}>
                        <Button onPress={handleSubmit(onSubmit)}>
                            Submit
                        </Button>
                    </Form.Trigger>
                </Form>

                <H5 onPress={() => router.push("/signin")} style={{ cursor: "pointer" }}>
                    Already have an account? Sign in
                </H5>
            </View>
        </ScrollView>
    );
}
