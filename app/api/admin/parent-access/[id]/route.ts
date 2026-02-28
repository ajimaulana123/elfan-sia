import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Update parent access
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { isActive, expiresAt } = body;

    const updated = await prisma.parentAccess.update({
      where: { id },
      data: {
        isActive,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
      message: 'Parent access updated successfully',
    });
  } catch (error) {
    console.error('Update parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to update parent access' },
      { status: 500 }
    );
  }
}

// Delete parent access
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await prisma.parentAccess.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Parent access deleted successfully',
    });
  } catch (error) {
    console.error('Delete parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to delete parent access' },
      { status: 500 }
    );
  }
}
