// import { useQuery } from "@tanstack/react-query";
// import { p } from "node_modules/react-router/dist/development/index-react-server-client-CipGfVBI.d.mts";
// import { CreateStoreApi } from "../service/service";
// import type { StoreResponse } from "../types/storeSide/types";
import React, { useState } from "react";
import { useCreateStoreMutation, useDeleteMutation, useStoreQuery } from "../queries/stores";
import { useForm } from "react-hook-form";
import {
    Box, Button, Container, Dialog,
    Pagination, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TextField, Typography,
} from "@mui/material";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { blueGrey } from '@mui/material/colors';
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useSearchParams } from "react-router";


type FormValues = { name: string; address: string };

export const StoresList: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [page, setPage] = useState(1);
    const { data, isLoading, isError, error } = useStoreQuery(page);
    const [open, setOpen] = useState(false);
    // const [name, setName] = useState("");
    // const [address, setAddress] = useState("");
    const createStore = useCreateStoreMutation();
    const deleteStory = useDeleteMutation();
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const fontColor = blueGrey[700];
    const {
        register,
        handleSubmit,
        reset,
        // setError,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({ defaultValues: { name: "", address: "" } });

    // const [storeCreate, setStoreCreate] = useState(false);

    // const handleCreate = () => {
    //     createStore.mutate(
    //         { name, address },
    //         {
    //             onSuccess: () => {
    //                 setOpen(false);
    //                 setName("");
    //                 setAddress("");
    //             },
    //         },
    //     )
    // };

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>{(error as Error).message}</p>;

    const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
        // обновляем query param ?page=
        if (value === 1) {
            // убрать параметр для первой страницы (чтобы красиво)
            searchParams.delete('page');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ page: String(value) });
        }
        // scroll to top (опционально)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };


    const onSubmit = (values: FormValues) => {
        // trim and validate minimal
        const payload = { name: values.name.trim(), address: values.address.trim() };
        // if (!payload.name || !payload.address) return;

        createStore.mutate(payload, {
            onSuccess: () => {
                toast.success("Magazin uspeshno sozdan");

                reset();
                setOpen(false);
            },
            onError: (err: any) => {
                toast.error(err?.response?.data?.message || "Oshibka pri sozdanya magazin")
            }
        });
        console.log("storepage", payload);
    };

    const handleDelete = (id: number) => {
        if (!window.confirm("Vi uvereni, chto xotite udalit  magazin"))
            return;

        setDeletingId(id);

        setTimeout(() => {
            deleteStory.mutate(id, {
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
    }

    const handleCancel = (e?: React.MouseEvent) => {
        e?.preventDefault();
        e?.stopPropagation();
        reset({ name: "", address: "" });
    };

    return (
        <div className="p-4">
            <Container style={{ display: "flex", flexDirection: "row", marginTop: 15, }}>
                <Typography variant="h6" color={fontColor}>Магазины</Typography>
                <Button variant="contained" style={{
                    width: 103, position: "absolute", left: 1380, top: 38, right: 0,
                    border: "none", outline: 0, borderRadius: 9
                }}
                    onClick={() => setOpen(true)}>
                    <AddRoundedIcon /> Создать
                </Button>
            </Container>
            <Dialog open={open} onClose={() => setOpen(false)} sx={{ width: 900, margin: "auto" }}>
                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{
                    width: 380, height: 290, backgroundColor: "white",
                    borderColor: "red",
                    overflow: "hidden"
                }}>
                    <Container style={{ width: 370, marginTop: 28 }}>
                        <Typography variant="h6" mb={2} textAlign="center">
                            Создать магазин
                        </Typography>
                        <Button onClick={() => setOpen(false)} sx={{
                            fontSize: 19, color: "black",
                            bgcolor: "white", borderColor: "white", outline: "none",
                            position: "absolute", right: 260, top: 230
                        }}>X</Button>

                        <TextField
                            label="Название"
                            {...register("name", { required: "Введите название" })}
                            error={!!errors.name}
                            helperText={errors.name?.message as string}
                            fullWidth
                            sx={{ mb: 2, outline: 0 }}
                        />

                        <TextField
                            label="Адрес"
                            {...register("address", { required: "Введите адрес" })}
                            error={!!errors.address}
                            helperText={errors.address?.message as string}
                            fullWidth
                            sx={{ mb: 2 }}
                        />
                        <Container style={{ display: "flex", flexDirection: "row", gap: 7, marginLeft: 102 }}>
                            <Button type="button"
                                variant="outlined"
                                onClick={handleCancel}
                                disabled={createStore.isPending}
                                style={{ borderColor: "gray", outline: 0, width: 95, borderRadius: 8 }}>Отменить</Button>
                            <Button type="submit"
                                variant="contained"
                                disabled={createStore.isPending || isSubmitting}
                                // onClick={handleCreate}
                                style={{ width: 95, borderRadius: 8 }}>
                                {createStore.isPending ? "Создаётся..." : "Создать"}
                            </Button>
                        </Container>
                    </Container>
                </Box>
            </Dialog>
            <TableContainer component={Paper} sx={{ marginTop: 3, overflow: "hidden" }}>
                <Table style={{ marginLeft: 38 }}>
                    <TableHead>
                        <TableRow><TableCell sx={{ fontSize: 17.3, color: fontColor }}>N</TableCell><TableCell sx={{ fontSize: 17.3, color: fontColor }}>Название</TableCell><TableCell sx={{ fontSize: 17.3, color: fontColor }}>Адрес</TableCell><TableCell sx={{ fontSize: 17.3, color: fontColor }}>Можно покупать</TableCell></TableRow>
                    </TableHead>
                    <TableBody>
                        <AnimatePresence>
                            {data?.results.map((s: any) => (
                                <TableRow key={s.id}
                                    component={motion.tr}
                                    initial={{ opacity: 1 }}
                                    animate={{ opacity: deletingId === s.id ? 0 : 1 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25 }}
                                    sx={{ overflow: "hidden" }}
                                >
                                    <TableCell sx={{ fontSize: 17.2, color: fontColor }}>{s.id}</TableCell>
                                    <TableCell sx={{ fontSize: 17.3, color: fontColor }}>{s.name}</TableCell>
                                    <TableCell sx={{ fontSize: 17.3, color: fontColor }}>{s.address}</TableCell>
                                    <TableCell sx={{ fontSize: 17.3, color: fontColor }}>{String(!!s.can_purchase)}</TableCell>
                                    <TableCell><Button variant="contained"
                                        onClick={() => handleDelete(s.id)}> {deleteStory.isPending ? "udalyu..." : "Udalit"}</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </AnimatePresence>
                    </TableBody>
                </Table>
            </TableContainer>
            <Box display="flex" justifyContent="center" mt={2} >
                <Pagination count={data?.count} page={page} onChange={handlePageChange} />
            </Box>
        </div>
    )
};

export default StoresList;
