import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const data = [
  { name: "Bitcoin (BTC)", value: 210, color: "#4caf50" },
  { name: "Ethereum (ETH)", value: 646, color: "#7e57c2" },
  { name: "Solana (SOL)", value: 144, color: "#42a5f5" },
  { name: "Dogecoin (DOGE)", value: 144, color: "#26c6da" },
  { name: "BNB (BNB)", value: 144, color: "#ff9800" },
  { name: "Cardano (ADA)", value: 144, color: "#f44336" },
];

export default function Portfolio() {
  const total = data.reduce((acc, item) => acc + item.value, 0);
  const dataWithPercentage = data.map((item) => ({
    ...item,
    percentage: ((item.value / total) * 100).toFixed(1),
  }));

  return (
    <Box sx={{ p: 2, background: "#27272A", borderRadius: "16px", mt: 8 }}>
      <Grid container spacing={4}>
        {/* Left side */}
        <Grid item xs={12} md={5} textAlign={"start"} display={"flex"} flexDirection={"column"} justifyContent={"space-between"}>
          <Box>
            <Typography variant="subtitle2" color="gray">
            Portfolio Total
            </Typography>
            <Typography
                variant="h2"
                sx={{ fontWeight: "500", color: "#fff", my: 2 }}
            >
                $10,275.08
            </Typography>
          </Box>
          <Typography variant="caption" color="gray">
            Last updated: 3:42:12 PM
          </Typography>
        </Grid>

        {/* Donut Chart */}
        <Grid
          item
          xs={12}
          md={4}
          
        >
             <Typography
            variant="subtitle2"
            color="gray"
            sx={{ mb: 2, textAlign: { xs: "center", md: "left" } }}
          >
            Portfolio Allocation
          </Typography>
          <Box
            display="flex"
            justifyContent="start"
            alignItems="center"
            >
            <Box sx={{ width: 250, height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={dataWithPercentage}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={2}
                    >
                    {dataWithPercentage.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                    ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
                </ResponsiveContainer>
            </Box>
          </Box>
        </Grid>

        {/* Legend */}
        <Grid item xs={12} md={3} textAlign={"start"} display={"flex"} flexDirection={"column"} justifyContent={"space-between"}>
          {dataWithPercentage.map((entry, index) => (
            <Box
              key={index}
              display="flex"
              justifyContent="space-between"
              sx={{ mb: 1 }}
            >
              <Typography sx={{ color: entry.color }}>
                {entry.name}
              </Typography>
              <Typography sx={{ color: "#A1A1AA" }}>
                {entry.percentage}%
              </Typography>
            </Box>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
}
