// import { useMutation } from "@tanstack/react-query";
// import { useState } from "react";
// import "../../src/index.css"
// import { useLoginMutation } from "@/queries/auth";
// import type { LoginPayload } from "../types/authSide/auth";
// import { doLogin, loginRequest } from "../service/service";
// import { Button } from "@mui/material";
// import { Input } from "@mui/material";
// import { Card, CardContent, CardHeader, CardTitle } from "@mui/material";
// // import { Alert, AlertDescription, AlertTitle } from "@mui/material";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// type FormValues = {
//     phone_number: string;
//     password: string;
// };

// function getRouteForRole(role?: string): string | null {
//     if (!role) return null;
//     const r = String(role).trim().toLowerCase();
//     switch (r) {
//         case "superadmin":
//             return "/superadmin";
//         case "store_admin":
//         case "storeadmin":
//             return "/store_admin";
//         case "seller":
//             return "/seller";
//         default:
//             return null; // unknown role -> don't navigate
//     }
// }


// export default function LoginPage() {
//     const [phone, setPhone] = useState("");
//     const [password, setPassword] = useState("");
//     const normalizePhone = (v?: string) => (v ? v.replace(/\s+/g, "") : "");
//     const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
//         mode: "onSubmit",
//         defaultValues: { phone_number: "", password: "" }
//     });


//     const mutation = useMutation({
//         mutationFn: (body: LoginPayload) => loginRequest(body),
//         onSuccess: (data) => {
//             doLogin(data);
//             window.location.href = "/";
//         }
//     });

//     const mutation = useLoginMutation();

//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         mutation.mutate({ phone_number, password });
//     };


//     return (
//         <div className="flex justify-center items-center min-h-screen bg-muted/20">
//             <Card className="w-[380px] shadow-xl">
//                 <CardHeader>
//                     <CardTitle className="text-center text-2xl">Login</CardTitle>
//                 </CardHeader>

//                 <CardContent>
//                     {mutation.isError && (
//                         <Alert variant="destructive" className="mb-4">
//                             <AlertTitle>Error</AlertTitle>
//                             <AlertDescription>
//                                 {(mutation.error as Error).message}
//                             </AlertDescription>
//                         </Alert>
//                     )}

//                     <form onSubmit={handleSubmit} className="space-y-4">
//                         <Input
//                             placeholder="Phone number"
//                             value={phone_number}
//                             onChange={(e) => setPhone(e.target.value)}
//                         />

//                         <Input
//                             type="password"
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                         />

//                         <Button
//                             type="submit"
//                             className="w-full"
//                             disabled={mutation.isPending}
//                         >
//                             {mutation.isPending ? "Loading..." : "Login"}
//                         </Button>
//                     </form>
//                 </CardContent>
//             </Card>
//         </div>
//     );

// }
import { useForm, Controller } from "react-hook-form";
import { useState, useEffect, use } from "react";
import { useLoginMutation } from "../queries/auth";
import { Box, Button, Container, Typography, TextField, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Alert, AlertTitle, AlertDescription } from "../../srccomponents/ui/alert";
import { CircularProgress } from "@mui/material";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { setUser, logout } from "../store/slice/authslice";
import { refreshTokenApi } from "../service/service";

type FormValues = {
    phone_number: string;
    password: string;
};

function getRouteForRole(role?: string) : string {
    // if (!role) return null;
    // const r = role.trim().toLowerCase();
    console.log("yes", role);

    switch (role) {
        case "superadmin":
            return "/superadmin";

        case "store_admin":
            // case "storeadmin":
            return "/store_admin";

        case "seller":
            return "/seller";

        default:
            return "/login";
    }
}

export default function LoginPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {
        handleSubmit, control,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        mode: "onSubmit",
        defaultValues: { phone_number: "", password: "" },
    });
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => setShowPassword(s => !s);
    const mutation = useLoginMutation();
    console.log("mutate", mutation);


    useEffect(() => {
        refreshTokenApi()
            .then((user) => {
                dispatch(setUser(user));
                console.log("user", user);

                const route = getRouteForRole(user.role);
                if (!route) {
                    throw new Error("Unknown role");
                }
                console.log("route", route);

                navigate(route, { replace: true });
            })
            .catch(() => {
                dispatch(logout());
                navigate("/login", { replace: true });
            });
    }, []);

    const onSubmit = (values: FormValues) => {
        mutation.mutate(values, {
            onSuccess: (data) => {
                // сохраняем токены
                localStorage.setItem("accessToken", data.access);
                console.log("accesslogin", data.access)
                localStorage.setItem("refreshToken", data.refresh);
                console.log("refreshtokrn", data.refresh)
                // saveTokens(data.access, data.refresh);

                navigate("/superadmin", { replace: true });

                // // определяем путь
                // const role = data.user?.role;
                // console.log("role", role);
                // const route = getRouteForRole(role);
                // console.log("route", route);

                // if (!route) {
                //     toast.error("Роль пользователя не распознана");
                //     return;
                // }

                // navigate(route, {replace: true});
            },

            onError: (error: any) => {
                toast.error(
                    error?.response?.data?.detail ||
                    // error?.response?.data?.non_field_errors?.[0] ||
                    "Неверный логин или пароль"
                );
            },
        });
    };

    return (
        // <div className="flex justify-center items-center min-h-screen bg-muted/20">
        //     <Card className="w-[380px] shadow-xl">
        //         <CardHeader>
        //             <Typography className="text-center text-2xl">Login</Typography>
        //         </CardHeader>

        //         <CardContent>
        //             {mutation.isError && (
        //                 <Alert variant="destructive" className="mb-4">
        //                     <AlertTitle>Error</AlertTitle>
        //                     <AlertDescription>
        //                         {(mutation.error as Error).message}
        //                     </AlertDescription>
        //                 </Alert>
        //             )}

        //             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        //                 {/* PHONE */}
        //                 <div>
        //                     <Input
        //                         placeholder="Phone number"
        //                         {...register("phone_number", {
        //                             required: "Phone number is required",
        //                             minLength: {
        //                                 value: 9,
        //                                 message: "Phone number is too short",
        //                             },
        //                         })}
        //                     />
        //                     {errors.phone_number && (
        //                         <p className="text-red-500 text-sm">
        //                             {errors.phone_number.message}
        //                         </p>
        //                     )}
        //                 </div>

        //                 {/* PASSWORD */}
        //                 <div>
        //                     <Input
        //                         type="password"
        //                         placeholder="Password"
        //                         {...register("password", {
        //                             required: "Password is required",
        //                         })}
        //                     />
        //                     {errors.password && (
        //                         <p className="text-red-500 text-sm">
        //                             {errors.password.message}
        //                         </p>
        //                     )}
        //                 </div>

        //                 {/* <Button
        //                     type="submit"
        //                     className="w-full"
        //                     disabled={mutation.isPending}
        //                 >
        //                     {mutation.isPending ? "Loading..." : "Login"}
        //                 </Button> */}
        //             </form>
        //         </CardContent>
        //     </Card>
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            className="login-form"
            noValidate
            autoComplete="off"
            sx={{ width: 372, border: 1, margin: "auto", marginTop: 15, borderRadius: 3, borderColor: "gray", pb: 4 }}
        >
            {mutation.isError && (
                <Alert variant="destructive" className="mb-4">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        {(mutation.error as Error).message}
                    </AlertDescription>
                </Alert>
            )}
            <Container style={{
                width: 360, display: "flex", flexDirection: "column", gap: 18, marginTop: 27
            }}
                className="login-container">
                <Typography variant="h5" style={{ marginTop: 18, color: "gray", margin: "auto" }}>Войти</Typography>
                <Controller
                    name="phone_number"
                    control={control}
                    rules={{
                        required: "Введите номер телефона",
                        validate: v => /^\+998\d{9}$/.test(v || "") || "Формат: +998XXXXXXXXX"
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Телефон"
                            placeholder="+998991234567"
                            variant="outlined"
                            error={!!errors.phone_number}
                            helperText={errors.phone_number ? (errors.phone_number.message as string) : ""}
                            fullWidth
                            inputMode="tel"
                            autoComplete="tel"
                            size="small"
                        />
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    rules={{ required: "Введите пароль" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Пароль"
                            type={showPassword ? "text" : "password"}
                            variant="outlined"
                            size="small"
                            error={!!errors.password}
                            helperText={errors.password ? (errors.password.message as string) : ""}
                            fullWidth
                            autoComplete="current-password"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton aria-label="toggle password visibility" onClick={toggleShowPassword} edge="end">
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                    )}
                />
                <Button
                    type="submit"
                    variant="contained"
                    className="w-full"
                    size="large"
                    disabled={mutation.isPending || isSubmitting}
                    startIcon={mutation.isPending ? <CircularProgress size={18} /> : undefined}
                >
                    {mutation.isPending ? "Loading..." : "Login"}
                </Button>
                {mutation.isError && (
                    <Alert >
                        {((mutation.error as any)?.response?.data?.detail) ||
                            ((mutation.error as any)?.response?.data?.non_field_errors?.[0]) ||
                            "Неверный телефон или пароль"}
                    </Alert>
                )}
            </Container>
        </Box>
    );
}
