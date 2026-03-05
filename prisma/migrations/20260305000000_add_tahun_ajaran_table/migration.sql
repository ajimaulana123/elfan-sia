-- CreateTable
CREATE TABLE "tahun_ajaran" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "tahun" VARCHAR(20) NOT NULL,
    "semester" VARCHAR(50) NOT NULL,
    "tanggal_mulai" DATE NOT NULL,
    "tanggal_selesai" DATE NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT false,
    "keterangan" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tahun_ajaran_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tahun_ajaran_tahun_semester_key" ON "tahun_ajaran"("tahun", "semester");

-- CreateIndex
CREATE INDEX "idx_tahun_ajaran_active" ON "tahun_ajaran"("is_active");

-- CreateIndex
CREATE INDEX "idx_tahun_ajaran_tahun_semester" ON "tahun_ajaran"("tahun", "semester");
