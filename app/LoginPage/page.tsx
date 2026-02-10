'use client';

import { useState } from 'react';
import { supabase } from '../../services/api';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { toast } from 'sonner';
import { LogIn } from 'lucide-react';

interface LoginPageProps {
  onSuccess: () => void;
  onRegisterClick: () => void;
  onCancel: () => void;
}

export function LoginPage({ onSuccess, onRegisterClick, onCancel }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      toast.success('¡Bienvenido de nuevo!');
      onSuccess();
    } catch (err: unknown) {
      console.error('Login error:', err);
      if (err instanceof Error) {
        toast.error(err.message || 'Error al iniciar sesión');
      } else {
        toast.error('Error al iniciar sesión');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-purple-900">Iniciar Sesión</CardTitle>
          <CardDescription className="text-center">Ingresa a tu cuenta de TechHub Store</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={loading}>
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              ) : (
                <LogIn className="w-4 h-4 mr-2" />
              )}
              Ingresar
            </Button>
            <div className="flex justify-between items-center mt-4">
               <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">
                Cancelar
              </button>
              <button type="button" onClick={onRegisterClick} className="text-sm text-purple-600 hover:underline">
                ¿No tienes cuenta? Regístrate
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
