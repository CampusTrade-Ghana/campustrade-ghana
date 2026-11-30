
"use client";

import { useEffect, useMemo, useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SellPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sellerId, setSellerId] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [university, setUniversity] = useState("");
  const [campus, setCampus] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/auth/login");
        return;
      }

      setSellerId(data.user.id);

      const { data: profile } = await supabase
        .from("profiles")
        .select("university, campus")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profile) {
        setUniversity(profile.university || "");
        setCampus(profile.campus || "");
      }

      setLoading(false);
    }

    loadProfile();
  }, [router, supabase]);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    setError("");

    const file = event.target.files?.[0];

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5MB.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!selectedFile) {
      setError("Please select a product image.");
      return;
    }

    const cleanedPhone = sellerPhone.replace(/[\s()+-]/g, "");

    if (!/^0\d{9}$/.test(cleanedPhone) && !/^233\d{9}$/.test(cleanedPhone)) {
      setError("Enter a valid Ghanaian WhatsApp number, e.g. 0241234567 or 233241234567.");
      return;
    }

    if (!sellerId) {
      setError("Your account could not be verified. Please sign in again.");
      return;
    }

    setSaving(true);

    try {
      const safeFileName = selectedFile.name.replace(
        /[^a-zA-Z0-9.-]/g,
        "-"
      );

      const filePath = `${sellerId}/${Date.now()}-${safeFileName}`;

      const { data: uploadedImage, error: uploadError } = await supabase
        .storage
        .from("product-images")
        .upload(filePath, selectedFile, {
          cacheControl: "3600",
          upsert: false,
          contentType: selectedFile.type,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data: publicImage } = supabase.storage
        .from("product-images")
        .getPublicUrl(uploadedImage.path);

      const {
  data: { user: currentUser },
  error: currentUserError,
} = await supabase.auth.getUser();

if (currentUserError || !currentUser) {
  throw new Error("Your login session could not be verified. Please sign in again.");
}

const { data: existingProfile, error: profileError } = await supabase
  .from("profiles")
  .select("id")
  .eq("id", currentUser.id)
  .maybeSingle();

if (profileError) {
  throw new Error(`Could not verify your profile: ${profileError.message}`);
}

if (!existingProfile) {
  throw new Error(
    `No accessible profile found for logged-in ID: ${currentUser.id}`
  );
}
const { error: insertError } = await supabase
  .from("products")
  .insert({
    seller_id: currentUser.id,
    name: name.trim(),
    description: description.trim(),
    price: Number(price),
    category,
    university: university.trim(),
    campus: campus.trim(),
    seller_phone: cleanedPhone,
    image_url: publicImage.publicUrl,
  });

if (insertError) {
  throw new Error(insertError.message);
}

      setMessage("Your product has been published successfully!");
      setSaving(false);

      setTimeout(() => {
        router.push("/marketplace");
        router.refresh();
      }, 1200);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <p className="text-slate-600">Loading your account...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            CampusTrade Ghana
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            List a product
          </h1>

          <p className="mt-2 text-slate-600">
            Reach customers around university campuses across Ghana.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Product name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lenovo Laptop"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your product..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Price (GH₵) *
              </label>
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="3500.00"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category *
              </label>
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
              >
                <option value="">Choose category</option>
                <option value="Food & Drinks">Food & Drinks</option>
                <option value="Groceries">Groceries</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Books & Learning">Books & Learning</option>
                <option value="Hostel Essentials">Hostel Essentials</option>
                <option value="Services">Services</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                University
              </label>
              <input
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="e.g. KNUST"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Campus / Area
              </label>
              <input
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                placeholder="e.g. Kumasi"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              WhatsApp number *
            </label>
            <input
              required
              type="tel"
              value={sellerPhone}
              onChange={(e) => setSellerPhone(e.target.value)}
              placeholder="e.g. 0241234567"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
            <p className="mt-2 text-xs text-slate-500">
              Buyers will use this number to contact you about your product. You can enter a Ghanaian number starting with 0 or 233.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Product photo *
            </label>

            <input
              type="file"
              accept="image/*"
              required
              onChange={handleImageChange}
              className="block w-full cursor-pointer rounded-lg border border-slate-300 p-3 text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
            />

            <p className="mt-2 text-xs text-slate-500">
              Select a photo from your phone gallery or laptop. Maximum size: 5MB.
            </p>

            {previewUrl && (
              <div className="mt-4">
                <p className="mb-2 text-sm font-medium text-slate-700">
                  Image preview
                </p>
                <img
                  src={previewUrl}
                  alt="Selected product preview"
                  className="h-56 w-full rounded-xl border border-slate-200 object-contain bg-slate-50"
                />
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving || !sellerId}
            className="w-full rounded-lg bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Uploading and publishing..." : "Publish product"}
          </button>
        </form>
      </div>
    </main>
  );
}
