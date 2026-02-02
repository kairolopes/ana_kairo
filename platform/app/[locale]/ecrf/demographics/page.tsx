'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Save, Send, AlertCircle, History, FileText, Mic } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AuditTrailDialog } from '@/components/audit-trail-dialog';

export default function DemographicsECRFPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showAuditTrail, setShowAuditTrail] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [formData, setFormData] = useState({
    dob: '',
    gender: '',
    race: '',
    ethnicity: '',
    informedConsentDate: ''
  });

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
        // Real Voice Recognition (Web Speech API)
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
             // @ts-ignore
             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
             const recognition = new SpeechRecognition();
             recognition.lang = 'en-US'; // or 'pt-BR' based on user pref
             recognition.continuous = false;
             recognition.interimResults = false;

             recognition.onstart = () => {
                 console.log("Voice recognition started");
             };

             recognition.onresult = (event: any) => {
                 const transcript = event.results[0][0].transcript.toLowerCase();
                 console.log("Heard:", transcript);
                 
                 // Simple keyword matching for demo
                 if (transcript.includes("male") && !transcript.includes("female")) {
                     setFormData(prev => ({...prev, gender: 'male'}));
                 } else if (transcript.includes("female")) {
                     setFormData(prev => ({...prev, gender: 'female'}));
                 }

                 if (transcript.includes("hispanic") || transcript.includes("latino")) {
                    setFormData(prev => ({...prev, ethnicity: 'hispanic'}));
                 }

                 // Date parsing (very basic for demo)
                 // "January 15th 1980" -> 1980-01-15
                 // This is complex to do robustly in client-side JS without a library like chrono-node
                 // So we keep the specific simulation for the date part if exact phrase is heard, 
                 // or just alert the user what was heard.
                 
                 alert(`Heard: "${transcript}"\n\nUpdated form fields based on keywords.`);
                 setIsListening(false);
             };

             recognition.onerror = (event: any) => {
                 console.error("Speech recognition error", event.error);
                 setIsListening(false);
                 alert("Voice recognition error: " + event.error);
             };
             
             recognition.onend = () => {
                 setIsListening(false);
             };

             recognition.start();
        } else {
            // Fallback for browsers without support
            setTimeout(() => {
                setIsListening(false);
                alert("Simulated: Voice input recognized 'Male, born January 15th 1980'");
                setFormData(prev => ({...prev, gender: 'male', dob: '1980-01-15'}));
            }, 2000);
        }
    }
  };

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Data saved successfully!');
    }, 1000);
  };

  const handleSubmit = () => {
    if (!formData.dob || !formData.gender) {
      alert('Please fill in all required fields.');
      return;
    }
    // Simulate validation and sign
    const confirmSign = confirm('By submitting this form, you certify that the data is accurate. Continue?');
    if (confirmSign) {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            router.back(); // Go back to participant details
        }, 1000);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* Audit Trail Dialog */}
      <AuditTrailDialog 
        open={showAuditTrail} 
        onOpenChange={setShowAuditTrail}
        context="Demographics Form - Subject 101-001"
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">Demographics</h1>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">In Progress</Badge>
            </div>
            <p className="text-sm text-muted-foreground">Subject 101-001 • Screening Visit</p>
          </div>
        </div>
        <div className="flex gap-2">
            <Button 
                variant={isListening ? "destructive" : "outline"} 
                onClick={handleVoiceInput}
                className={isListening ? "animate-pulse" : ""}
            >
                <Mic className="mr-2 h-4 w-4" /> {isListening ? 'Listening...' : 'Voice Input'}
            </Button>
            <Button variant="outline" onClick={() => alert("Simulated: Connecting to wearable device (Fitbit/Apple Watch)... Data synced.")}>
                <Watch className="mr-2 h-4 w-4" /> Sync Wearable
            </Button>
            <Button variant="outline" onClick={() => setShowAuditTrail(true)}>
                <History className="mr-2 h-4 w-4" /> Audit Trail
            </Button>
            <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                <AlertCircle className="mr-2 h-4 w-4" /> 0 Queries
            </Button>
        </div>
      </div>

      {/* Form Content */}
      <Card>
        <CardHeader>
          <CardTitle>Subject Information</CardTitle>
          <CardDescription>
            Please enter the demographic data as per source documents.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Date of Birth */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth <span className="text-red-500">*</span></Label>
              <Input 
                id="dob" 
                type="date" 
                value={formData.dob}
                onChange={(e) => setFormData({...formData, dob: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="ic_date">Informed Consent Date</Label>
                <Input 
                    id="ic_date" 
                    type="date"
                    value={formData.informedConsentDate}
                    onChange={(e) => setFormData({...formData, informedConsentDate: e.target.value})}
                />
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-3">
            <Label>Sex at Birth <span className="text-red-500">*</span></Label>
            <RadioGroup 
                value={formData.gender} 
                onValueChange={(val) => setFormData({...formData, gender: val})}
                className="flex flex-col space-y-1"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male" className="font-normal">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female" className="font-normal">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="unknown" id="unknown" />
                <Label htmlFor="unknown" className="font-normal">Unknown / Not Reported</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Ethnicity */}
          <div className="space-y-2">
            <Label htmlFor="ethnicity">Ethnicity</Label>
            <Select 
                value={formData.ethnicity} 
                onValueChange={(val) => setFormData({...formData, ethnicity: val})}
            >
              <SelectTrigger id="ethnicity">
                <SelectValue placeholder="Select ethnicity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hispanic">Hispanic or Latino</SelectItem>
                <SelectItem value="not_hispanic">Not Hispanic or Latino</SelectItem>
                <SelectItem value="not_reported">Not Reported</SelectItem>
                <SelectItem value="unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Race */}
          <div className="space-y-2">
            <Label htmlFor="race">Race</Label>
            <Select 
                value={formData.race} 
                onValueChange={(val) => setFormData({...formData, race: val})}
            >
              <SelectTrigger id="race">
                <SelectValue placeholder="Select race" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="white">White</SelectItem>
                <SelectItem value="black">Black or African American</SelectItem>
                <SelectItem value="asian">Asian</SelectItem>
                <SelectItem value="native">American Indian or Alaska Native</SelectItem>
                <SelectItem value="pacific">Native Hawaiian or Other Pacific Islander</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </CardContent>
        <CardFooter className="flex justify-between border-t bg-gray-50/50 p-6">
            <div className="text-xs text-muted-foreground">
                Last saved: Never
            </div>
            <div className="flex gap-3">
                <Button variant="outline" onClick={handleSave} disabled={loading}>
                    <Save className="mr-2 h-4 w-4" /> Save
                </Button>
                <Button onClick={handleSubmit} disabled={loading}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Sign & Complete
                </Button>
            </div>
        </CardFooter>
      </Card>

        {/* Queries Section Placeholder */}
        <Card className="border-red-100">
            <CardHeader className="py-4">
                <CardTitle className="text-base flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    Page Queries
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">No open queries on this form.</p>
            </CardContent>
        </Card>

    </div>
  );
}

// Helper icon component
function CheckCircle({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    )
}
