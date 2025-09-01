import React, { useState, useEffect } from "react";
import {
    Box,
    Button,
    Typography,
    Grid,
    Modal,
    TextField,
    IconButton,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Card,
    CardContent,
    Avatar,
    Radio,
    Menu,
    MenuItem,
} from "@mui/material";
import { Refresh, MoreVert } from "@mui/icons-material";
import axios from "axios";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import StarIcon from '@mui/icons-material/Star';
import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import EditNoteIcon from '@mui/icons-material/EditNote';
import DeleteIcon from '@mui/icons-material/Delete';
import { TableContainer, Paper } from "@mui/material";

const COINGECKO_API_KEY = "CG-kRWz6Frid6FBpRDnumqHraSL";

// ---------- Types ----------
interface TokenRow {
    name: string;
    symbol: string;
    logo: string;
    price: number;
    change: number;
    sparkline: number[];
    holdings: number;
}

interface CoinSearchResult {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
}

// -------- Dummy Data for Initial row that will be shown in table --------
const initialRows: TokenRow[] = [
    {
        name: "Bitcoin",
        symbol: "BTC",
        logo: "https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png",
        price: 65000,
        change: 2.5,
        sparkline: [64000, 64500, 64200, 64800, 65000],
        holdings: 0.5,
    },
    {
        name: "Ethereum",
        symbol: "ETH",
        logo: "https://assets.coingecko.com/coins/images/279/thumb/ethereum.png",
        price: 3400,
        change: -1.2,
        sparkline: [3500, 3480, 3450, 3420, 3400],
        holdings: 2,
    },
    {
        name: "Solana",
        symbol: "SOL",
        logo: "https://assets.coingecko.com/coins/images/4128/thumb/solana.png",
        price: 160,
        change: 3.8,
        sparkline: [150, 152, 155, 158, 160],
        holdings: 10,
    },
    {
        name: "Cardano",
        symbol: "ADA",
        logo: "https://assets.coingecko.com/coins/images/975/thumb/cardano.png",
        price: 0.45,
        change: 0.5,
        sparkline: [0.42, 0.43, 0.44, 0.45, 0.45],
        holdings: 500,
    },
    {
        name: "Dogecoin",
        symbol: "DOGE",
        logo: "https://assets.coingecko.com/coins/images/5/thumb/dogecoin.png",
        price: 0.1,
        change: -0.8,
        sparkline: [0.11, 0.105, 0.102, 0.101, 0.1],
        holdings: 1000,
    },
    {
        name: "BNB",
        symbol: "BNB",
        logo: "https://assets.coingecko.com/coins/images/12591/thumb/BNB.png",
        price: 300,
        change: 1.1,
        sparkline: [290, 295, 298, 299, 300],
        holdings: 3,
    },
    {
        name: "Polygon",
        symbol: "MATIC",
        logo: "https://assets.coingecko.com/coins/images/4713/thumb/matic-token-icon.png",
        price: 0.9,
        change: 1.5,
        sparkline: [0.85, 0.87, 0.88, 0.89, 0.9],
        holdings: 200,
    },
];

// -------- Modal Component --------
const AddTokenModal = ({
    open,
    onClose,
    onAdd,
}: {
    open: boolean;
    onClose: () => void;
    onAdd: (token: TokenRow) => void;
}) => {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<CoinSearchResult[]>([]);
    const [selected, setSelected] = useState<CoinSearchResult | null>(null);

    useEffect(() => {
        if (search.length > 2) {
            axios
                .get<{ coins: CoinSearchResult[] }>(
                    `https://api.coingecko.com/api/v3/search?query=${search}`,
                    {
                        headers: { "x-cg-demo-api-key": COINGECKO_API_KEY },
                    }
                )
                .then((res) => setResults(res.data.coins || []))
                .catch(() => setResults([]));
        }
    }, [search]);

    const handleAdd = () => {
        if (selected) {
            onAdd({
                name: selected.name,
                symbol: selected.symbol.toUpperCase(),
                logo: selected.thumb,
                price: Math.random() * 1000,
                change: parseFloat((Math.random() * 10 - 5).toFixed(2)),
                sparkline: Array.from({ length: 5 }, () => Math.random() * 1000),
                holdings: Math.floor(Math.random() * 10),
            });
            onClose();
        }
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box
                sx={{
                    width: 500,
                    bgcolor: "#1E1E20",
                    p: 3,
                    borderRadius: 2,
                    mx: "auto",
                    mt: 10,
                    color: "#fff",
                }}
            >
                <Typography variant="h6" mb={2}>
                    Add Token
                </Typography>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search token..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{
                        mb: 2,
                        bgcolor: "#2a2a2d",
                        input: { color: "#fff" },
                    }}
                />
                <Box sx={{ maxHeight: 300, overflowY: "auto" }}>
                    {results.map((coin) => (
                        <Box
                            key={coin.id}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                p: 1,
                                "&:hover": { bgcolor: "#2a2a2d", cursor: "pointer" },
                            }}
                            onClick={() => setSelected(coin)}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Avatar src={coin.thumb} />
                                <Typography>
                                    {coin.name} ({coin.symbol.toUpperCase()})
                                </Typography>
                            </Box>
                            <Radio checked={selected?.id === coin.id} />
                        </Box>
                    ))}
                </Box>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    disabled={!selected}
                    onClick={handleAdd}
                >
                    Add to Watchlist
                </Button>
            </Box>
        </Modal>
    );
};

// -------- Main Component --------
export default function WatchList() {
    const [rows, setRows] = useState<TokenRow[]>(initialRows);
    const [open, setOpen] = useState(false);

    // Menu states
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedRow, setSelectedRow] = useState<number | null>(null);
    const [editRow, setEditRow] = useState<number | null>(null);
    const [editHoldings, setEditHoldings] = useState<number>(0);

    // Pagination states
    const [page, setPage] = useState(1);
    const rowsPerPage = 6;

    const handleAdd = (token: TokenRow) => {
        setRows((prev) => [...prev, token]);
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, index: number) => {
        setAnchorEl(event.currentTarget);
        setSelectedRow(index);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedRow(null);
    };

    const handleRemove = () => {
        if (selectedRow !== null) {
            setRows((prev) => prev.filter((_, i) => i !== selectedRow));
        }
        handleMenuClose();
    };

    const handleEdit = () => {
        if (selectedRow !== null) {
            setEditRow(selectedRow);
            setEditHoldings(rows[selectedRow].holdings);
        }
        handleMenuClose();
    };

    const handleSave = (index: number) => {
        setRows((prev) =>
            prev.map((row, i) =>
                i === index ? { ...row, holdings: editHoldings } : row
            )
        );
        setEditRow(null);
    };

    const totalPages = Math.ceil(rows.length / rowsPerPage);
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = Math.min(startIndex + rowsPerPage, rows.length);
    const currentRows = rows.slice(startIndex, endIndex);

    return (
        <Card sx={{ bgcolor: "transparent", color: "#fff", boxShadow: "none" }}>
            <CardContent>
                {/* Header */}
                <Grid container justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6" sx={{ display: "flex", alignItems: "center" }}><StarIcon sx={{ color: "#A9E851", pr: "10px" }} /> Watchlist</Typography>
                    <Box>
                        <Button
                            variant="contained"
                            startIcon={<Refresh />}
                            sx={{
                                mr: 2,
                                bgcolor: "#27272A",
                                boxShadow: "none",
                                textTransform: "capitalize",
                                "&:hover": {
                                    bgcolor: "#27272A"
                                }
                            }}
                            onClick={() => alert("Prices refreshed (dummy)")}
                        >
                            Refresh Prices
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                mr: 2,
                                bgcolor: "#A9E851",
                                boxShadow: "none",
                                color: "#18181B",
                                textTransform: "capitalize",
                                "&:hover": {
                                    bgcolor: "#A9E851"
                                }
                            }}
                            onClick={() => setOpen(true)}
                        >
                            <AddIcon sx={{ mr: 1 }} />Add Token
                        </Button>
                    </Box>
                </Grid>

                {/* Table */}
                <TableContainer
                    component={Paper}
                    sx={{
                        border: "1px solid grey",
                        borderRadius: "10px",
                        overflow: "hidden", // important to clip child table corners
                        bgcolor: "#1E1E20", // background match
                    }}
                >
                    <Table>
                        <TableHead sx={{
                            bgcolor: "#27272A",
                            borderRadius: "10px",
                        }}>
                            <TableRow>
                                <TableCell sx={{ color: "gray" }}>Token</TableCell>
                                <TableCell sx={{ color: "gray" }}>Price</TableCell>
                                <TableCell sx={{ color: "gray" }}>24%</TableCell>
                                <TableCell sx={{ color: "gray" }}>Sparkline (7D)</TableCell>
                                <TableCell sx={{ color: "gray" }}>Holdings</TableCell>
                                <TableCell sx={{ color: "gray" }}>Value</TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {currentRows.map((row, i) => {
                                const globalIndex = startIndex + i;
                                return (
                                    <TableRow key={i}>
                                        <TableCell sx={{ borderBottom: "none" }}>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                <Avatar src={row.logo} />
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center"
                                                    }}
                                                >
                                                    <Typography px={1} sx={{ color: "#F4F4F5" }}>{row.name}</Typography>
                                                    <Typography variant="caption" color="gray">
                                                        ({row.symbol})
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{ color: "grey", borderBottom: "none" }}>${row.price.toFixed(2)}</TableCell>
                                        <TableCell sx={{ color: "grey", borderBottom: "none" }}>
                                            {row.change}%
                                        </TableCell>
                                        <TableCell sx={{ borderBottom: "none" }}>
                                            <ResponsiveContainer width={100} height={40}>
                                                <LineChart data={row.sparkline.map((p, idx) => ({ idx, p }))}>
                                                    <Line
                                                        type="monotone"
                                                        dataKey="p"
                                                        stroke={row.change >= 0 ? "lightgreen" : "red"}
                                                        dot={false}
                                                    />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </TableCell>
                                        <TableCell sx={{ color: "grey", borderBottom: "none" }}>
                                            {editRow === globalIndex ? (
                                                <TextField
                                                    type="number"
                                                    size="small"
                                                    value={editHoldings}
                                                    onChange={(e) => setEditHoldings(Number(e.target.value))}
                                                    sx={{ bgcolor: "#2a2a2d", input: { color: "#fff" } }}
                                                />
                                            ) : (
                                                row.holdings
                                            )}
                                        </TableCell>
                                        <TableCell sx={{ color: "grey", borderBottom: "none" }}>${(row.holdings * row.price).toFixed(2)}</TableCell>
                                        <TableCell sx={{ borderBottom: "none" }}>
                                            {editRow === globalIndex ? (
                                                <Button
                                                    size="small"
                                                    variant="contained"
                                                    onClick={() => handleSave(globalIndex)}
                                                    sx={{
                                                        bgcolor: "#A9E851",
                                                        boxShadow: "none",
                                                        color: "#18181B",
                                                        textTransform: "capitalize",
                                                        "&:hover": {
                                                            bgcolor: "#A9E851"
                                                        }
                                                    }}
                                                >
                                                    Save
                                                </Button>
                                            ) : (
                                                <IconButton onClick={(e) => handleMenuOpen(e, globalIndex)}>
                                                    <MoreHorizIcon sx={{ color: "gray" }} />
                                                </IconButton>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>

                </TableContainer>

                {/* Menu */}
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    PaperProps={{
                        sx: {
                            bgcolor: "#27272A",
                        },
                    }}
                >
                    <MenuItem
                        onClick={handleEdit}
                        sx={{
                            bgcolor: "#27272A",
                            color: "#A1A1AA",
                            "&:hover": { bgcolor: "#3a3a3d", color: "#A1A1AA" },
                        }}
                    > <EditNoteIcon sx={{ mr: 1 }} />Edit Holdings</MenuItem>
                    <MenuItem
                        onClick={handleRemove}
                        sx={{
                            bgcolor: "#27272A",
                            color: "#FDA4AF",
                            "&:hover": { bgcolor: "#3a3a3d", color: "#FDA4AF" },
                        }}
                    ><DeleteIcon sx={{ mr: 1 }} />Remove</MenuItem>
                </Menu>

                {/* Pagination */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mt: 2,
                        color: "gray",
                    }}
                >
                    <Typography variant="body2">
                        {startIndex + 1} — {endIndex} of {rows.length} results
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, alignItems: "baseline" }}>
                        <Typography variant="body2">
                            {page} of {totalPages} pages
                        </Typography>
                        <Button
                            disabled={page === 1}
                            onClick={() => setPage((p) => p - 1)}
                            sx={{ color: "gray" }}
                        >
                            Prev
                        </Button>

                        <Button
                            disabled={page === totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            sx={{ color: "gray" }}
                        >
                            Next
                        </Button>
                    </Box>
                </Box>
            </CardContent>

            {/* Add Token Modal */}
            <AddTokenModal open={open} onClose={() => setOpen(false)} onAdd={handleAdd} />
        </Card>
    );
}
