import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { useAppSelector } from '@/lib/redux/hooks';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';

export default function Settings() {
  const { user } = useAppSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('account');
  
  // Account settings state
  const [accountForm, setAccountForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'Viewer',
    language: 'english',
    theme: 'system',
  });
  
  // Notifications settings state
  const [notificationsSettings, setNotificationsSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    marketingEmails: false,
    securityAlerts: true,
    loginAlerts: true,
  });
  
  // Privacy settings state
  const [privacySettings, setPrivacySettings] = useState({
    dataSharingLevel: 'minimal',
    analyticsConsent: true,
    cookiePreference: 'essential',
    sessionTimeout: 30,
  });
  
  // Handle account form changes
  const handleAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAccountForm({
      ...accountForm,
      [name]: value,
    });
  };
  
  // Handle notification toggle
  const handleNotificationToggle = (key: string, checked: boolean) => {
    setNotificationsSettings({
      ...notificationsSettings,
      [key]: checked,
    });
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Settings updated successfully");
  };
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account settings and preferences</p>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>
          
          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your personal information and account settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        name="name"
                        placeholder="Enter your name" 
                        value={accountForm.name}
                        onChange={handleAccountChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        name="email"
                        type="email" 
                        placeholder="Enter your email" 
                        value={accountForm.email}
                        onChange={handleAccountChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input 
                        id="role"
                        value={accountForm.role} 
                        disabled
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select 
                        value={accountForm.language}
                        onValueChange={(value) => setAccountForm({ ...accountForm, language: value })}
                      >
                        <SelectTrigger id="language">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="spanish">Spanish</SelectItem>
                          <SelectItem value="french">French</SelectItem>
                          <SelectItem value="german">German</SelectItem>
                          <SelectItem value="japanese">Japanese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="theme">Theme Preference</Label>
                    <RadioGroup 
                      value={accountForm.theme} 
                      onValueChange={(value) => setAccountForm({ ...accountForm, theme: value })}
                      className="flex space-x-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="light" id="theme-light" />
                        <Label htmlFor="theme-light">Light</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="dark" id="theme-dark" />
                        <Label htmlFor="theme-dark">Dark</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="system" id="theme-system" />
                        <Label htmlFor="theme-system">System</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="pt-4">
                    <Button type="submit">Save Changes</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>
                  Change your password
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Password updated successfully"); }}>
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input 
                      id="current-password" 
                      type="password" 
                      placeholder="Enter your current password"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input 
                        id="new-password" 
                        type="password" 
                        placeholder="Enter new password"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input 
                        id="confirm-password" 
                        type="password" 
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <Button type="submit">Update Password</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Notifications Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Control when and how you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="email-notifications">
                      <AccordionTrigger>Email Notifications</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">All Email Notifications</Label>
                              <p className="text-sm text-slate-500">Enable or disable all email notifications</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.emailNotifications}
                              onCheckedChange={(checked) => handleNotificationToggle('emailNotifications', checked)}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">Weekly Digest</Label>
                              <p className="text-sm text-slate-500">Receive a weekly summary of activities</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.weeklyDigest}
                              onCheckedChange={(checked) => handleNotificationToggle('weeklyDigest', checked)}
                              disabled={!notificationsSettings.emailNotifications}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">Marketing Emails</Label>
                              <p className="text-sm text-slate-500">Receive marketing and promotional emails</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.marketingEmails}
                              onCheckedChange={(checked) => handleNotificationToggle('marketingEmails', checked)}
                              disabled={!notificationsSettings.emailNotifications}
                            />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="push-notifications">
                      <AccordionTrigger>Push Notifications</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">All Push Notifications</Label>
                              <p className="text-sm text-slate-500">Enable or disable all push notifications</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.pushNotifications}
                              onCheckedChange={(checked) => handleNotificationToggle('pushNotifications', checked)}
                            />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="security-notifications">
                      <AccordionTrigger>Security Notifications</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">Security Alerts</Label>
                              <p className="text-sm text-slate-500">Get notified about important security events</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.securityAlerts}
                              onCheckedChange={(checked) => handleNotificationToggle('securityAlerts', checked)}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <Label className="font-medium">Login Alerts</Label>
                              <p className="text-sm text-slate-500">Get notified of new logins to your account</p>
                            </div>
                            <Switch 
                              checked={notificationsSettings.loginAlerts}
                              onCheckedChange={(checked) => handleNotificationToggle('loginAlerts', checked)}
                            />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
                
                <div className="pt-6">
                  <Button onClick={() => toast.success("Notification preferences saved!")}>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Privacy Settings */}
          <TabsContent value="privacy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Controls</CardTitle>
                <CardDescription>
                  Manage your privacy and data sharing settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="font-medium">Data Sharing Level</Label>
                    <RadioGroup 
                      value={privacySettings.dataSharingLevel} 
                      onValueChange={(value) => setPrivacySettings({ ...privacySettings, dataSharingLevel: value })}
                      className="space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="minimal" id="data-minimal" />
                        <Label htmlFor="data-minimal" className="font-normal">Minimal - Only essential data</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="moderate" id="data-moderate" />
                        <Label htmlFor="data-moderate" className="font-normal">Moderate - Allow some feature improvements</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="full" id="data-full" />
                        <Label htmlFor="data-full" className="font-normal">Full - Help improve all services</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Analytics Consent</Label>
                      <p className="text-sm text-slate-500">Allow us to collect anonymous usage data</p>
                    </div>
                    <Switch 
                      checked={privacySettings.analyticsConsent}
                      onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, analyticsConsent: checked })}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="font-medium">Cookie Preferences</Label>
                    <Select 
                      value={privacySettings.cookiePreference}
                      onValueChange={(value) => setPrivacySettings({ ...privacySettings, cookiePreference: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select cookie preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="essential">Essential Only</SelectItem>
                        <SelectItem value="functional">Functional</SelectItem>
                        <SelectItem value="analytics">Analytics</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="all">Accept All</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Session Timeout (minutes)</Label>
                      <span className="text-sm font-medium">{privacySettings.sessionTimeout}</span>
                    </div>
                    <Slider
                      value={[privacySettings.sessionTimeout]}
                      min={5}
                      max={60}
                      step={5}
                      onValueChange={(value) => setPrivacySettings({ ...privacySettings, sessionTimeout: value[0] })}
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>5 min</span>
                      <span>60 min</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6">
                  <Button onClick={() => toast.success("Privacy settings saved!")}>Save Privacy Settings</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>
                  Control your personal data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Button variant="outline" className="w-full sm:w-auto" onClick={() => toast.success("Data export requested. You'll receive an email soon.")}>
                    Request Data Export
                  </Button>
                  <p className="mt-2 text-xs text-slate-500">
                    You'll receive an export of all your personal data within 48 hours.
                  </p>
                </div>
                
                <div>
                  <Button 
                    variant="destructive" 
                    className="w-full sm:w-auto"
                    onClick={() => toast.error("This would delete your account permanently. Feature disabled in demo.")}
                  >
                    Delete Account
                  </Button>
                  <p className="mt-2 text-xs text-slate-500">
                    This will permanently delete your account and all associated data.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}