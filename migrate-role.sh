#!/bin/bash

# Migration Script: KARYAWAN → GURU
# This script automates the migration process

echo "🚀 Starting Role Migration: KARYAWAN → GURU"
echo "============================================"
echo ""

# Step 1: Generate Prisma Client
echo "📦 Step 1: Generating Prisma Client..."
npx prisma generate
if [ $? -eq 0 ]; then
    echo "✅ Prisma Client generated successfully"
else
    echo "❌ Failed to generate Prisma Client"
    exit 1
fi
echo ""

# Step 2: Create Migration
echo "🔄 Step 2: Creating migration..."
npx prisma migrate dev --name change_karyawan_to_guru
if [ $? -eq 0 ]; then
    echo "✅ Migration created successfully"
else
    echo "❌ Failed to create migration"
    exit 1
fi
echo ""

# Step 3: Update existing data
echo "📝 Step 3: Updating existing data..."
echo "Please run this SQL manually in your database:"
echo ""
echo "UPDATE users SET role = 'GURU' WHERE role = 'KARYAWAN';"
echo ""
echo "Or open Prisma Studio to update manually:"
echo "npx prisma studio"
echo ""

# Step 4: Verification
echo "✅ Migration steps completed!"
echo ""
echo "📋 Next steps:"
echo "1. Update existing data using SQL or Prisma Studio"
echo "2. Verify changes: npx prisma studio"
echo "3. Test application: npm run dev"
echo ""
echo "📖 For detailed guide, see: MIGRATION_GUIDE.md"
