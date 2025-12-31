import { useSearchParams } from "react-router";
import { useCreateEmployeesMutation, useDeleteEmployeesMutation, useEmployeeQuery } from "../queries/employees";
import { type StoreInfo } from "../types/employe/emplpyee";
import { Controller, useForm } from "react-hook-form";
import React, { useState, useEffect } from "react";
// import { blueGrey } from '@mui/material/colors';
import SearchIcon from '@mui/icons-material/Search';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Autocomplete, Box, Button, CircularProgress, Container, Dialog, MenuItem, Pagination, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { teal } from '@mui/material/colors';
import { toast } from "sonner";
import { ROLE_CREATE_MAP } from "../role/RoleAllowes";
import "../index.css";
import type { CreateEmployeePayload, EmployeeRole } from "../types/employe/emplpyee";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthUser } from "../hook/useAuthUser";
import { getStoresApi } from "../service/service";
// import { type GetCurrentProfile } from "../types/authSide/auth";


type FormValues = {
    phone_number: string;
    full_name?: string;
    role: "seller" | "store_admin" | "superadmin";
    store?: StoreInfo | null;
    password: string;
};


export function EmployessPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page") ?? 1);
    const query = searchParams.get("search") ?? "";
    const { data, isLoading, isError, error } = useEmployeeQuery({ page, search: query });
    const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormValues>({
        defaultValues: { phone_number: "", full_name: "", role: "seller", store: null, password: "" }
    });

    const [storeOpen, setStoreOpen] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const pageSize = 10;
    const pageCount = Math.ceil((data?.count ?? 0) / pageSize);
    const currentUser = useAuthUser();
    const currentRole = currentUser?.role as EmployeeRole | undefined;
    const currentUserStore = currentUser?.store ?? null;
    const [storeOptions, setStoreOptions] = useState<StoreInfo[]>([]);
    const createEmployees = useCreateEmployeesMutation();
    const deleteEmployees = useDeleteEmployeesMutation();
    const [storeInput, setStoreInput] = useState<string>();
    const [deletingId, setDeletingId] = useState<number | null>(null);
    // const fontColor = blueGrey[700];
    const buttonColor = teal[800];
    // const [loadingStores, setLoadingStores] = useState(false);
    const loadingStores = dialogOpen && storeOptions.length === 0;
    const allowedRoles = currentRole
        ? ROLE_CREATE_MAP[currentRole]
        : [];
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        console.debug("[Parent] visible changed:", visible);
    }, [visible]);

    useEffect(() => {
        if (!storeOpen) return;

        // setLoadingStores(true);

        const timeout = setTimeout(async () => {
            try {
                const data = await getStoresApi(storeInput);
                setStoreOptions(data);
            } finally {
                // setLoadingStores(false);
            }
        }, 400);

        return () => clearTimeout(timeout);
    }, [storeInput, storeOpen]);

    useEffect(() => {
        if (!currentRole && currentUserStore) {
            // устанавливаем объект store в форму, чтобы Autocomplete показал текущее значение
            setValue("store", currentUserStore as StoreInfo);
        } else if (currentRole) {
            setValue("store", null);
        }
    }, [currentRole, currentUserStore, setValue]);

    if (isLoading) return <p><CircularProgress /></p>
    if (isError) return <p>{(error as Error).message}</p>

    const handlePageChangeCreate = (_: React.ChangeEvent<unknown>, value: number) => {
        if (value === 1) {
            searchParams.delete('page');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ page: String(value) });
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onSubmit = (data: FormValues) => {
        const payload: CreateEmployeePayload = {
            phone_number: data.phone_number,
            full_name: data.full_name || null,
            role: data.role,
            password: data.password,
            store:
                currentRole === "superadmin"
                    ? data.store?.id ?? null
                    : currentUser?.store.id,
        };
        createEmployees.mutate(payload,

            {
                onSuccess: () => {
                    toast.success("Сотрудник создан");
                    reset();
                    setStoreOpen(false);
                },
                onError: (err: any) => {
                    toast.error(err?.response?.data?.message || "Ошибка создания сотрудника");
                },
            }
        );
        console.log("storepage", data);
    };

    const handleDeleteEmployess = (id: number) => {
        if (!window.confirm("Vi uvereni, chto xotite udalit  magazin"))
            return;

        setDeletingId(id);

        setTimeout(() => {
            deleteEmployees.mutate(id, {
                onSuccess: () => {
                    toast.success("Магазин удалён");
                    setDeletingId(null);
                },
                onError: () => {
                    toast.error("Ошибка при удалении");
                    setDeletingId(null);
                },
            });
        }, 450);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            if (value) {
                params.set("search", value);
                params.delete("page"); // сбрасываем страницу
            } else {
                params.delete("search");
            }
            return params;
        });
    };

    const handleCancel = (e?: React.MouseEvent) => {
        e?.preventDefault();
        e?.stopPropagation();
        reset({ full_name: "", phone_number: "", store: null, password: "", role: "seller" });

        Object.keys(errors).forEach((k) => {
            // @ts-ignore
            setError(k, { type: "manual", message: "" });
        });
        // finally close modal
        try {
            setVisible(false);
        } catch (err) {
            console.error("[CreateEmployeeForm] setVisible failed", err);
        }
    };

    const role = watch("role");

    const requireStoreSelect =
        currentRole === "superadmin" &&
        (role === "store_admin" || role === "seller");

    return (
        <>
            <Container style={{ display: "flex", flexDirection: "row", overflow: "hidden" }}>
                <Container>
                    <Typography variant="h5" mb={-2} marginLeft={-69} className="employe-title">Сотрудники</Typography>
                </Container>
                <Container style={{ width: 580, display: "flex", flexDirection: "row" }}>
                    <SearchIcon style={{
                        position: "absolute", top: 83, right: 437, borderRadius: 3, color: "gray", zIndex: 10, width: 30, height: 38, marginTop: -5,
                        backgroundColor: "white"
                    }} />
                    <TextField
                        size="small"
                        placeholder="Поиск сотрудника"
                        value={query}
                        onChange={handleSearchChange}
                        sx={{ minWidth: 270 }}
                        style={{ marginTop: 18.6, backgroundColor: "white" }}
                    />
                    {/* {allowedRoles.length > 0 && ( */}
                    < Button variant="contained" style={{
                        width: 113,
                        border: 0, outline: 0, padding: 0,
                        borderRadius: 8, position: "absolute", top: 76, height: 40, right: 34,
                        backgroundColor: buttonColor
                    }}
                        onClick={() => setDialogOpen(true)}>
                        <PersonAddIcon />
                        Создать
                    </Button>
                    {/* )} */}
                </Container>
            </Container>
            <TableContainer component={Paper} sx={{ marginTop: 2.5, overflow: "hidden" }}>
                <Table className="employe-size" sx={{ marginLeft: 4 }}>
                    <TableHead>
                        <TableRow className="employe-inner">
                            <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p">N</Typography></TableCell>
                            <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p">Телефон номер</Typography></TableCell>
                            <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p" >Полный имя</Typography></TableCell>
                            <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p">Роль</Typography></TableCell>
                            <TableCell>Магазин</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <AnimatePresence>
                            {data?.results.map((e: any) => (
                                <TableRow key={e.id}
                                    component={motion.tr}
                                    initial={{ opacity: 1 }}
                                    animate={{ opacity: deletingId === e.id ? 0 : 1 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25 }}
                                    sx={{ overflow: "hidden" }}
                                >
                                    <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p">{e.id}</Typography></TableCell>
                                    <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p" >{e.phone_number}</Typography></TableCell>
                                    <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p" >{e.full_name ?? "-"}</Typography></TableCell>
                                    <TableCell><Typography sx={{ fontSize: 17.3 }} className="employe-p" >{e.role}</Typography></TableCell>
                                    <TableCell>{e.store ? `${e.store.name} (${e.store.id})` : "-"}</TableCell>
                                    <TableCell><Button variant="contained" onClick={() => handleDeleteEmployess(e.id)} disabled={deleteEmployees.isPending}>{deleteEmployees.isPending ? "udalyu" : "Udalit"}</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </AnimatePresence>
                    </TableBody>
                </Table>
            </TableContainer>
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} sx={{
                overflow: "hidden",
            }}>
                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: 450 }} >
                    <Typography variant="h6" mb={1.5} style={{ marginTop: "30px", textAlign: "center" }}>Создать сотрудника</Typography>
                    <Button onClick={() => setDialogOpen(false)}
                        sx={{ color: "black", position: "absolute", top: 4, left: 385, fontSize: 21, backgroundColor: "white" }}>X</Button>
                    <Container style={{ overflow: "hidden", width: 400, margin: "auto", paddingBottom: 20 }}>
                        <TextField
                            label="Телефон номер"
                            {...register("phone_number", {
                                required: "Введите номер",
                                validate: v => /^\+998\d{9}$/.test(v || "") || "Формат +998XXXXXXXXX"
                            })}
                            error={!!errors.phone_number}
                            helperText={errors.phone_number?.message as string}
                            fullWidth sx={{ mb: 2 }}
                            style={{ height: "47px" }}
                        />

                        <TextField
                            label="Имя"
                            {...register("full_name")}
                            error={!!errors.full_name}
                            helperText={errors.full_name?.message as string}
                            fullWidth sx={{ mb: 2 }}
                        />
                        {currentRole ? (
                            <Controller
                                name="store"
                                control={control}
                                rules={{
                                    validate: (v) =>
                                        requireStoreSelect ? !!v || "Выберите магазин" : true,
                                }}
                                render={({ field }) => (
                                    <Autocomplete
                                        {...field}
                                        open={storeOpen}
                                        onOpen={() => setStoreOpen(true)}
                                        onClose={() => setStoreOpen(false)}
                                        options={storeOptions}
                                        loading={loadingStores}
                                        value={field.value ?? null}
                                        inputValue={storeInput}
                                        onInputChange={(_, value) => setStoreInput(value)}
                                        onChange={(_, value) => field.onChange(value)}
                                        getOptionLabel={(option) =>
                                            option ? `${option.name} (${option.id})` : ""
                                        }
                                        isOptionEqualToValue={(o, v) => o.id === v?.id}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Магазин (выберите)"
                                                error={!!errors.store}
                                                helperText={errors.store ? (errors.store.message as string) : ""}
                                                fullWidth
                                                InputProps={{
                                                    ...params.InputProps,
                                                    endAdornment: (
                                                        <>
                                                            {loadingStores ? <CircularProgress size={20} /> : null}
                                                            {params.InputProps.endAdornment}
                                                        </>
                                                    ),
                                                }}
                                            />
                                        )}
                                    />
                                )}
                            />

                            // )}
                            // />
                        ) : (
                            <TextField
                                label="Магазин"
                                // error={!!errors.store}
                                // helperText={errors.store?.message}
                                // InputProps={{
                                //     ...params.InputProps,
                                //     endAdornment: (
                                //         <>
                                //             {loadingStores && (
                                //                 <CircularProgress size={20} />
                                //             )}
                                //             {params.InputProps.endAdornment}
                                //         </>
                                //     ),
                                // }}
                                value={currentUserStore ? `${currentUserStore.id} (${currentUserStore.name})` : "—"}
                                fullWidth
                                InputProps={{ readOnly: true }}
                                sx={{ mb: 2 }}
                            />
                        )}

                        <TextField
                            select
                            label="Роль"
                            // defaultValue="seller"
                            {...register("role", { required: true })}
                            fullWidth sx={{ mb: 2 }}
                            error={!!errors.role}
                            helperText={errors.role?.message}
                        >
                            {allowedRoles.map((role: any) => (
                                <MenuItem key={role} value={role}>{role}
                                </MenuItem>

                            ))}
                            <MenuItem value="seller">seller</MenuItem>
                            <MenuItem value="store_admin">store_admin</MenuItem>
                        </TextField>
                        <TextField
                            label="Пароль"

                            {...register("password", { required: "Введите пароль" })}
                            type="password"
                            error={!!errors.password}
                            helperText={errors.password?.message as string}
                            fullWidth sx={{ mb: 2 }}
                        />
                        <Container sx={{ width: 300, display: "flex", flexDirection: "row", gap: 1, marginLeft: 16 }}>
                            <Button type="button" variant="outlined" onClick={handleCancel}
                                disabled={createEmployees.isPending} style={{ borderRadius: 8, width: "95px", outline: 0 }}>
                                Отменить
                            </Button>
                            <Button type="submit" variant="contained" disabled={createEmployees.isPending}
                                style={{ borderRadius: 8, outline: 0 }}>
                                {createEmployees.isPending ? "Создаётся..." : "Создать"}
                            </Button>
                        </Container>
                    </Container>
                </Box>
            </Dialog>
            <Box display="flex" justifyContent="center" mt={2}>
                <Pagination count={pageCount} page={page} onChange={handlePageChangeCreate} />
            </Box>
        </>
    )
}