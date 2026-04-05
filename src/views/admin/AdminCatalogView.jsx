import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function categoryRowsFromRecord(rec) {
  if (!rec || typeof rec !== "object") return [];
  return Object.entries(rec)
    .map(([id, name]) => ({ id: Number(id), name }))
    .sort((a, b) => a.id - b.id);
}

export default function AdminCatalogView({
  categoryRecord,
  products,
  loading,
  error,
  actionError,
  onClearActionError,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const categories = categoryRowsFromRecord(categoryRecord);
  const [catDialog, setCatDialog] = useState({ open: false, mode: "create", id: null, name: "" });
  const [prodDialog, setProdDialog] = useState({
    open: false,
    mode: "create",
    id: null,
    product_name: "",
    price: "",
    quantity: "",
    manufacturing_date: new Date().toISOString().slice(0, 10),
    category_id: "",
  });

  const openCreateCat = () => {
    setCatDialog({ open: true, mode: "create", id: null, name: "" });
    onClearActionError?.();
  };
  const openEditCat = (c) => {
    setCatDialog({ open: true, mode: "edit", id: c.id, name: c.name });
    onClearActionError?.();
  };

  const openCreateProd = () => {
    const firstId = categories[0]?.id;
    setProdDialog({
      open: true,
      mode: "create",
      id: null,
      product_name: "",
      price: "",
      quantity: "",
      manufacturing_date: new Date().toISOString().slice(0, 10),
      category_id: firstId != null ? String(firstId) : "",
    });
    onClearActionError?.();
  };

  const openEditProd = (p) => {
    setProdDialog({
      open: true,
      mode: "edit",
      id: p.id,
      product_name: p.name,
      price: String(p.price),
      quantity: String(p.quantity),
      manufacturing_date: p.manufacturing_date,
      category_id: String(p.category_id),
    });
    onClearActionError?.();
  };

  const submitCategory = async () => {
    const name = catDialog.name.trim();
    if (!name) return;
    try {
      if (catDialog.mode === "create") {
        await onCreateCategory(name);
      } else {
        await onUpdateCategory(catDialog.id, name);
      }
      setCatDialog((d) => ({ ...d, open: false }));
    } catch {
      /* actionError set in controller */
    }
  };

  const handleProductSave = async () => {
    try {
      if (prodDialog.mode === "create") {
        await onCreateProduct(prodDialog);
      } else {
        await onUpdateProduct(prodDialog.id, prodDialog);
      }
      setProdDialog((d) => ({ ...d, open: false }));
    } catch {
      /* actionError set in controller */
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {actionError && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={onClearActionError}>
          {actionError}
        </Alert>
      )}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress color="primary" />
        </Box>
      )}
      {!loading && !error && (
        <Stack spacing={3}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">Categories</Typography>
              <Button startIcon={<AddIcon />} variant="contained" size="small" onClick={openCreateCat}>
                Add category
              </Button>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categories.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>{c.id}</TableCell>
                      <TableCell>{c.name}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" aria-label="edit" onClick={() => openEditCat(c)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          aria-label="delete"
                          onClick={() => onDeleteCategory(c.id)}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">Products</Typography>
              <Button
                startIcon={<AddIcon />}
                variant="contained"
                size="small"
                onClick={openCreateProd}
                disabled={categories.length === 0}
              >
                Add product
              </Button>
            </Stack>
            <TableContainer sx={{ overflowX: "auto" }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Qty</TableCell>
                    <TableCell>Mfg date</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.id}</TableCell>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.price}</TableCell>
                      <TableCell>{p.quantity}</TableCell>
                      <TableCell>{p.manufacturing_date}</TableCell>
                      <TableCell>{categoryRecord?.[String(p.category_id)] ?? p.category_id}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" aria-label="edit" onClick={() => openEditProd(p)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" aria-label="delete" onClick={() => onDeleteProduct(p.id)}>
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Stack>
      )}

      <Dialog open={catDialog.open} onClose={() => setCatDialog((d) => ({ ...d, open: false }))} fullWidth maxWidth="xs">
        <DialogTitle>{catDialog.mode === "create" ? "New category" : "Edit category"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Name"
            fullWidth
            value={catDialog.name}
            onChange={(e) => setCatDialog((d) => ({ ...d, name: e.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCatDialog((d) => ({ ...d, open: false }))}>Cancel</Button>
          <Button onClick={() => void submitCategory()} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={prodDialog.open} onClose={() => setProdDialog((d) => ({ ...d, open: false }))} fullWidth maxWidth="sm">
        <DialogTitle>{prodDialog.mode === "create" ? "New product" : "Edit product"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              value={prodDialog.product_name}
              onChange={(e) => setProdDialog((d) => ({ ...d, product_name: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Price"
              type="number"
              value={prodDialog.price}
              onChange={(e) => setProdDialog((d) => ({ ...d, price: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Quantity"
              type="number"
              value={prodDialog.quantity}
              onChange={(e) => setProdDialog((d) => ({ ...d, quantity: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Manufacturing date"
              type="date"
              value={prodDialog.manufacturing_date}
              onChange={(e) => setProdDialog((d) => ({ ...d, manufacturing_date: e.target.value }))}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              select
              label="Category"
              value={prodDialog.category_id}
              onChange={(e) => setProdDialog((d) => ({ ...d, category_id: e.target.value }))}
              fullWidth
            >
              {categories.map((c) => (
                <MenuItem key={c.id} value={String(c.id)}>
                  {c.name} (id {c.id})
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProdDialog((d) => ({ ...d, open: false }))}>Cancel</Button>
          <Button onClick={() => void handleProductSave()} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
