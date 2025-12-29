import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import {
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import students from '@/routes/students';

interface Student {
    id: number;
    code_apogee: string;
    nom: string;
    prenom: string;
    telephone: string | null;
    email: string;
    photo_url: string;
}

interface StudentFormProps {
    student?: Student | null;
    onSuccess: () => void;
}

export function StudentForm({ student, onSuccess }: StudentFormProps) {
    const [preview, setPreview] = useState<string | null>(student?.photo_url || null);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: student ? 'put' : 'post',
        nom: student?.nom || '',
        prenom: student?.prenom || '',
        email: student?.email || '',
        telephone: student?.telephone || '',
        photo: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const url = student ? students.update({ student: student.id }).url : students.store().url;

        post(url, {
            onSuccess: () => {
                reset();
                onSuccess();
            },
            forceFormData: true,
        });
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('photo', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <DialogHeader>
                <DialogTitle>{student ? 'Modifier l\'étudiant' : 'Ajouter un étudiant'}</DialogTitle>
                <DialogDescription>
                    Remplissez les informations ci-dessous pour {student ? 'mettre à jour' : 'enregistrer'} un étudiant.
                </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
                <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-muted shadow-sm">
                        {preview ? (
                            <img src={preview} alt="Aperçu" className="h-full w-full object-cover" />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground text-xs text-center p-2">
                                Pas de photo
                            </div>
                        )}
                    </div>
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="photo">Photo</Label>
                        <Input
                            id="photo"
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="cursor-pointer"
                        />
                        {errors.photo && <p className="text-xs text-destructive">{errors.photo}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="nom">Nom</Label>
                        <Input
                            id="nom"
                            value={data.nom}
                            onChange={(e) => setData('nom', e.target.value)}
                            placeholder="ex: Benali"
                        />
                        {errors.nom && <p className="text-xs text-destructive">{errors.nom}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="prenom">Prénom</Label>
                        <Input
                            id="prenom"
                            value={data.prenom}
                            onChange={(e) => setData('prenom', e.target.value)}
                            placeholder="ex: Ahmed"
                        />
                        {errors.prenom && <p className="text-xs text-destructive">{errors.prenom}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email Académique</Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="a.benali@ensa.ac.ma"
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                        id="telephone"
                        value={data.telephone}
                        onChange={(e) => setData('telephone', e.target.value)}
                        placeholder="+212 6xx-xxxxxx"
                    />
                    {errors.telephone && <p className="text-xs text-destructive">{errors.telephone}</p>}
                </div>
            </div>

            <DialogFooter>
                <Button type="submit" disabled={processing} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                    {student ? 'Mettre à jour' : 'Ajouter l\'étudiant'}
                </Button>
            </DialogFooter>
        </form>
    );
}
