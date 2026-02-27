#!/bin/bash

# Script: Update Database KARYAWAN to GURU
# Usage: ./update-database.sh

echo "============================================"
echo "Update Database: KARYAWAN to GURU"
echo "============================================"
echo ""

echo "WARNING: This will update all KARYAWAN users to GURU"
echo ""
read -p "Are you sure you want to continue? (Y/N): " confirm

if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
    echo ""
    echo "❌ Update cancelled by user"
    exit 0
fi

echo ""
echo "📦 Step 1: Generating Prisma Client..."
npx prisma generate
if [ $? -ne 0 ]; then
    echo "❌ Failed to generate Prisma Client"
    exit 1
fi
echo "✅ Prisma Client generated"
echo ""

echo "🔄 Step 2: Running update script..."
npx tsx scripts/update-role-direct.ts
if [ $? -ne 0 ]; then
    echo "❌ Update failed"
    exit 1
fi
echo ""

echo "============================================"
echo "✅ Update completed!"
echo "============================================"
echo ""
echo "📝 Next steps:"
echo "  1. Verify: npx prisma studio"
echo "  2. Test: npm run dev"
echo ""
