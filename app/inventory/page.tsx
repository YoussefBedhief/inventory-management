"use client";

import { DataTable, schema } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import data from "../dashboard/data.json";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

type FormData = z.infer<typeof schema>;

export default function InventoryPage() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      header: "",
      type: "",
      status: "In Stock",
      target: "0",
      limit: "0",
      reviewer: "",
    },
  });

  const onSubmit = (data: FormData) => {
    console.log("Produit ajouté :", data);
    reset();
    setOpen(false);
  };

  return (
    <div className="container mx-auto py-10 px-4 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Plus className="mr-2 h-5 w-5" />
              Ajouter un produit
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Nouveau produit</DialogTitle>
              <DialogDescription>
                Remplissez les informations du produit. Vous pourrez les
                modifier plus tard.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="header">Nom du produit *</Label>
                  <Input
                    id="header"
                    placeholder="iPhone 15 Pro, MacBook Air..."
                    {...register("header")}
                  />
                  {errors.header && (
                    <p className="text-sm text-destructive">
                      {errors.header.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Catégorie *</Label>
                    <Input
                      id="type"
                      placeholder="Électronique, Vêtements..."
                      {...register("type")}
                    />
                    {errors.type && (
                      <p className="text-sm text-destructive">
                        {errors.type.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Statut de stock</Label>
                    <Select
                      onValueChange={(value) =>
                        setValue("status", value as string)
                      }
                      defaultValue="In Stock"
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="In Stock">En stock</SelectItem>
                        <SelectItem value="Low Stock">Stock faible</SelectItem>
                        <SelectItem value="Out of Stock">Rupture</SelectItem>
                        <SelectItem value="Discontinued">Arrêté</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="target">Quantité en stock</Label>
                    <Input
                      id="target"
                      type="number"
                      min="0"
                      placeholder="150"
                      {...register("target")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="limit">Prix unitaire HT (€)</Label>
                    <Input
                      id="limit"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="899.99"
                      {...register("limit")}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reviewer">Fournisseur (facultatif)</Label>
                  <Input
                    id="reviewer"
                    placeholder="Apple, Samsung, Nike..."
                    {...register("reviewer")}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">Créer le produit</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable data={data} />
    </div>
  );
}
