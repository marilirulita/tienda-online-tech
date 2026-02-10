'use client';

import { useState } from 'react';
import { api, supabase } from '../../services/api';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { toast } from 'sonner';
import { UserPlus } from 'lucide-react';

interface SignupPageProps {
  onSuccess: () => void;
  onLoginClick: () => void;
  onCancel: () => void;
}

export function SignupPage({ onSuccess, onLoginClick, onCancel }: SignupPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.signUp(email, password, name, adminCode);
      
      // Auto login after signup
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;

      toast.success('¡Cuenta creada exitosamente!');
      onSuccess();
    } catch (error: unknown) {
        console.error('Signup error:', error);
        const message = error instanceof Error ? error.message : String(error);
        toast.error(message || 'Error al registrarse');
      } finally {
        setLoading(false);
      }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-purple-900">Crear Cuenta</CardTitle>
          <CardDescription className="text-center">Únete a TechHub Store</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="Juan Pérez"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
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
            <div className="space-y-2">
              <Label htmlFor="adminCode" className="text-gray-500 text-xs">Código de Administrador (Opcional)</Label>
              <Input
                id="adminCode"
                type="text"
                placeholder="Código secreto para admins"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={loading}>
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              ) : (
                <UserPlus className="w-4 h-4 mr-2" />
              )}
              Registrarse
            </Button>
            <div className="flex justify-between items-center mt-4">
              <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">
                Cancelar
              </button>
              <button type="button" onClick={onLoginClick} className="text-sm text-purple-600 hover:underline">
                ¿Ya tienes cuenta? Inicia Sesión
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}