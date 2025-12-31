import { useState } from "react";
// import { Controller, useForm } from "react-hook-form";
import { useSearchParams } from "react-router";
import { useClientsQuery, useCreateClientsMutation, useDeleteClientsMutation } from "../queries/Clients";
import { Typography, TextField, Button, TableContainer, Paper, TableHead, TableRow, TableCell, TableBody, Stack, Pagination } from "@mui/material";
import { Container, SearchIcon, Table, Box, ShoppingCartIcon } from "lucide-react";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { blueGrey, teal } from '@mui/material/colors';
import { toast } from "sonner";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { CircularProgress } from "@mui/material";

export function ClientsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page") ?? 1);
    const query = searchParams.get("search") ?? "";
    const { data, isLoading, isError, error } = useClientsQuery({ page, search: query });
    // const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormValues>({
    //     defaultValues: { phone_number: "", full_name: "", role: "seller", store: null, password: "" }
    // });
    const [selectedClient, setSelectedClient] = useState<any | null>(null);
    // const [gamemodal, setGamemodal] = useState(false);
    // const [purchasemodal, setPurchasemodal] = useState(false);
    // const [storeOpen, setStoreOpen] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const pageSize = 10;
    const pageCount = Math.ceil((data?.count ?? 0) / pageSize);
    const createClients = useCreateClientsMutation();
    const deleteClients = useDeleteClientsMutation();
    // const [storeInput, setStoreInput] = useState<string>();
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const primary = blueGrey[800];

    if (isLoading) return <p><CircularProgress /></p>
    if (isError) return <p>{(error as Error).message}</p>



    // const onSubmit = (data: FormValues) => {
    //     const payload: CreateEmployeePayload = {
    //         phone_number: data.phone_number,
    //         full_name: data.full_name || null,
    //         role: data.role,
    //         password: data.password,
    //         store:
    //             currentRole === "superadmin"
    //                 ? data.store?.id ?? null
    //                 : currentUser?.store.id,
    //     };
    //     createEmployees.mutate(payload,

    //         {
    //             onSuccess: () => {
    //                 toast.success("Сотрудник создан");
    //                 reset();
    //                 setStoreOpen(false);
    //             },
    //             onError: (err: any) => {
    //                 toast.error(err?.response?.data?.message || "Ошибка создания сотрудника");
    //             },
    //         }
    //     );
    //     console.log("storepage", data);
    // };

    const handleDeleteClients = (id: number) => {
        if (!window.confirm("Vi uvereni, chto xotite udalit  magazin"))
            return;

        setDeletingId(id);

        setTimeout(() => {
            deleteClients.mutate(id, {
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

    const handlePageChangeCreate = (_: React.ChangeEvent<unknown>, value: number) => {
        if (value === 1) {
            searchParams.delete('page');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ page: String(value) });
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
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

    const handleAddPurchase = (client: any) => {
        setSelectedClient(client);
        // setPurchasemodal(true);
    };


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
                        // backgroundColor: buttonColor
                    }}
                        onClick={() => setDialogOpen(true)}>
                        <PersonAddIcon />
                        Создать
                    </Button>
                    {/* )} */}
                </Container>
            </Container>
            <TableContainer component={Paper} sx={{ mt: 2.5, overflow: "hidden" }}>
                <Table >
                    <TableHead>
                        <TableRow>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>N</TableCell>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>Телефон номер</TableCell>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>Имя</TableCell>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>Покупок (всего)</TableCell>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>Магазины / Бонусы</TableCell>
                            <TableCell style={{ color: primary, fontSize: 17.3 }}>Действия</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.results.map((c: any) => (
                            <TableRow key={c.id} >
                                <TableCell sx={{ fontSize: 17, color: primary }}>{c.id}</TableCell>
                                <TableCell sx={{ fontSize: 17, color: primary }}>{c.phone_number}</TableCell>
                                <TableCell sx={{ fontSize: 17, color: primary }}>{c.full_name ?? "-"}</TableCell>
                                <TableCell sx={{ fontSize: 17, color: primary }}>
                                    {c.global_summary?.purchases_count ?? 0} /{" "}
                                    {c.global_summary?.total_spent ?? 0}
                                </TableCell>
                                <TableCell sx={{ fontSize: 17, color: primary }}>
                                    {c.stores?.length ? (
                                        c.stores.map((s: any) => (
                                            <Box key={s.id} >
                                                {s.name} — бонусы: {s.current_bonuses} (покупок: {s.purchases_count})
                                            </Box>
                                        ))
                                    ) : (
                                        "-"
                                    )}
                                </TableCell>
                                <TableCell>
                                    <Stack direction="row" ml={-1} >
                                        <Button
                                            variant="text"
                                            size="small"
                                            onClick={() => handleAddPurchase(c)}
                                            sx={{ border: 0, color: "green", backgroundColor: 'white', borderRadius: 0, outline: 0 }}
                                        >
                                            <ShoppingCartIcon />
                                            Покупка
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            color="error"
                                            size="small"
                                            onClick={() => handleDeleteClients(c.id)}
                                            sx={{
                                                border: 0, borderColor: "white", backgroundColor: "white",
                                                outline: 0
                                            }}
                                        >
                                            <DeleteOutlineIcon />
                                        </Button>
                                        <Button
                                            variant="outlined"

                                            // onClick={() => handleClearBonuses(c)}
                                            sx={{
                                                width: 159, height: 33, border: 0,
                                                fontSize: 14, ml: -2.1
                                            }}
                                        >
                                            Сброс бонусов
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box display="flex" >
                <Pagination count={pageCount} page={page} onChange={handlePageChangeCreate} />
            </Box>
        </>

    )
}

