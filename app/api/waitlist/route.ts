import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email est requis' },
        { status: 400 }
      );
    }

    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      );
    }

    // Insertion dans la table "IA in prod 1"
    const { data, error } = await supabase
      .from('IA in prod 1')
      .insert([{ email }])
      .select();

    if (error) {
      console.error('Erreur Supabase complète:', error);
      
      // Messages d'erreur plus clairs
      let errorMessage = 'Erreur lors de l\'inscription';
      
      if (error.message.includes('duplicate') || error.code === '23505') {
        errorMessage = 'Cet email est déjà inscrit !';
      } else if (error.message.includes('pattern')) {
        errorMessage = 'Format d\'email invalide';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return NextResponse.json(
        { error: errorMessage, details: error },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Inscription réussie !', data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
