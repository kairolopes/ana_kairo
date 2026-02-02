'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Shield, Lock, Bell, Globe, User, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and system preferences.</p>
      </div>

      <Tabs defaultValue="account" className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">
            {/* Sidebar Navigation for Settings */}
            <div className="flex flex-col gap-2">
                <TabsList className="flex flex-col h-auto items-stretch bg-transparent p-0 gap-1">
                    <TabsTrigger value="account" className="justify-start data-[state=active]:bg-gray-100">
                        <User className="mr-2 h-4 w-4" /> Account
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="justify-start data-[state=active]:bg-gray-100">
                        <Bell className="mr-2 h-4 w-4" /> Notifications
                    </TabsTrigger>
                    <TabsTrigger value="security" className="justify-start data-[state=active]:bg-gray-100">
                        <Shield className="mr-2 h-4 w-4" /> Security & Compliance
                    </TabsTrigger>
                    <TabsTrigger value="roles" className="justify-start data-[state=active]:bg-gray-100">
                        <Lock className="mr-2 h-4 w-4" /> Roles & Permissions
                    </TabsTrigger>
                </TabsList>
            </div>

            {/* Content Area */}
            <div className="flex-1">
                {/* Account Tab */}
                <TabsContent value="account" className="mt-0 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>Update your personal details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src="/avatars/01.png" alt="@jdoe" />
                                    <AvatarFallback>JD</AvatarFallback>
                                </Avatar>
                                <Button variant="outline">Change Avatar</Button>
                            </div>
                            <Separator />
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First name</Label>
                                    <Input id="firstName" defaultValue="John" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last name</Label>
                                    <Input id="lastName" defaultValue="Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" defaultValue="john.doe@example.com" disabled />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="title">Job Title</Label>
                                    <Input id="title" defaultValue="Clinical Research Associate" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Save Changes</Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Language & Region</CardTitle>
                            <CardDescription>Set your preferred language and timezone.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Language</Label>
                                    <Select defaultValue="en">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select language" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="en">English (US)</SelectItem>
                                            <SelectItem value="pt">Português (BR)</SelectItem>
                                            <SelectItem value="es">Español</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Timezone</Label>
                                    <Select defaultValue="utc-3">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select timezone" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="utc-5">Eastern Time (US & Canada)</SelectItem>
                                            <SelectItem value="utc-3">Brasilia Time (Sao Paulo)</SelectItem>
                                            <SelectItem value="utc+0">London</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Security & Compliance Tab */}
                <TabsContent value="security" className="mt-0 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>eSignature Setup</CardTitle>
                            <CardDescription>Configure your electronic signature for 21 CFR Part 11 compliance.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Two-Factor Authentication (2FA)</Label>
                                    <p className="text-sm text-muted-foreground">Required for signing eCRFs.</p>
                                </div>
                                <Switch checked={true} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="pin">Signature PIN</Label>
                                <Input id="pin" type="password" placeholder="****" className="max-w-[200px]" />
                                <p className="text-xs text-muted-foreground">Used to validate your identity when signing documents.</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Update Security Settings</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                {/* Roles Tab (Demo Feature) */}
                <TabsContent value="roles" className="mt-0 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Role Simulation (Demo)</CardTitle>
                            <CardDescription>Switch roles to view the system from different perspectives.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4 rounded-md border p-4">
                                    <User />
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">Investigator (PI)</p>
                                        <p className="text-sm text-muted-foreground">Can sign eCRFs, view own site data.</p>
                                    </div>
                                    <Button variant="secondary">Switch</Button>
                                </div>
                                <div className="flex items-center space-x-4 rounded-md border p-4 bg-gray-50">
                                    <Shield />
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">CRA (Monitor)</p>
                                        <p className="text-sm text-muted-foreground">Can verify data, issue queries. (Active)</p>
                                    </div>
                                    <Badge>Current</Badge>
                                </div>
                                <div className="flex items-center space-x-4 rounded-md border p-4">
                                    <Lock />
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">Data Manager</p>
                                        <p className="text-sm text-muted-foreground">Can lock database, manage global queries.</p>
                                    </div>
                                    <Button variant="secondary">Switch</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="mt-0 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>Choose what you want to be notified about.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="notif-queries" className="flex flex-col space-y-1">
                                    <span>New Queries</span>
                                    <span className="font-normal text-xs text-muted-foreground">Receive emails when a new query is assigned to you.</span>
                                </Label>
                                <Switch id="notif-queries" defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="notif-sae" className="flex flex-col space-y-1">
                                    <span>SAE Alerts</span>
                                    <span className="font-normal text-xs text-muted-foreground">Immediate notification for Serious Adverse Events.</span>
                                </Label>
                                <Switch id="notif-sae" defaultChecked disabled />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

            </div>
        </div>
      </Tabs>
    </div>
  );
}
