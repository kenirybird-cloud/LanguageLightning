import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Plus, Edit, Trash2, Save, Settings, Upload, FileText, Shield, BarChart3, Bell } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { SecurityDashboard } from "@/components/security-dashboard";
import { MarketingDashboard } from "@/components/marketing-dashboard";
import { UserEngagement } from "@/components/user-engagement";
import type { AnchorQuestion, StageResource, InsertAnchorQuestion, InsertStageResource } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("settings");
  
  // App Settings
  const [appName, setAppName] = useState("EcoCareer Explorer");
  const [appDescription, setAppDescription] = useState("Your journey to a sustainable career starts here");

  // Questions Management
  const [editingQuestion, setEditingQuestion] = useState<AnchorQuestion | null>(null);
  const [newQuestion, setNewQuestion] = useState({
    stage: 1,
    question: "",
    description: "",
    tags: "",
    themeId: null as number | null
  });

  // Resources Management
  const [editingResource, setEditingResource] = useState<StageResource | null>(null);
  const [newResource, setNewResource] = useState({
    stage: 1,
    title: "",
    description: "",
    url: "",
    category: "",
    imageUrl: ""
  });

  const { data: questions } = useQuery<AnchorQuestion[]>({
    queryKey: ['/api/questions']
  });

  const { data: resources } = useQuery<StageResource[]>({
    queryKey: ['/api/resources/all']
  });

  // Mutations for questions
  const createQuestionMutation = useMutation({
    mutationFn: async (data: InsertAnchorQuestion) => {
      const response = await fetch("/api/questions", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/questions'] });
      toast({ title: "Question Added", description: "New anchor question created successfully." });
      setNewQuestion({ stage: 1, question: "", description: "", tags: "", themeId: null });
    }
  });

  const updateQuestionMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertAnchorQuestion> }) => {
      const response = await fetch(`/api/questions/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/questions'] });
      toast({ title: "Question Updated", description: "Anchor question updated successfully." });
      setEditingQuestion(null);
    }
  });

  const deleteQuestionMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/questions/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/questions'] });
      toast({ title: "Question Deleted", description: "Anchor question removed successfully." });
    }
  });

  // Mutations for resources
  const createResourceMutation = useMutation({
    mutationFn: async (data: InsertStageResource) => {
      const response = await fetch("/api/resources", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/resources/all'] });
      toast({ title: "Resource Added", description: "New stage resource created successfully." });
      setNewResource({ stage: 1, title: "", description: "", url: "", category: "", imageUrl: "" });
    }
  });

  const updateResourceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertStageResource> }) => {
      const response = await fetch(`/api/resources/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/resources/all'] });
      toast({ title: "Resource Updated", description: "Stage resource updated successfully." });
      setEditingResource(null);
    }
  });

  const deleteResourceMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/resources/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/resources/all'] });
      toast({ title: "Resource Deleted", description: "Stage resource removed successfully." });
    }
  });

  // Load saved settings
  useEffect(() => {
    const savedName = localStorage.getItem('app-name');
    const savedDescription = localStorage.getItem('app-description');
    if (savedName) setAppName(savedName);
    if (savedDescription) setAppDescription(savedDescription);
  }, []);

  const saveSettings = () => {
    localStorage.setItem('app-name', appName);
    localStorage.setItem('app-description', appDescription);
    toast({ title: "Settings Saved", description: "App configuration updated successfully." });
  };

  const handleCreateQuestion = () => {
    const tags = newQuestion.tags ? newQuestion.tags.split(',').map(t => t.trim()) : [];
    createQuestionMutation.mutate({
      stage: newQuestion.stage,
      question: newQuestion.question,
      description: newQuestion.description || null,
      tags: tags.length > 0 ? tags : null,
      themeId: newQuestion.themeId
    });
  };

  const handleUpdateQuestion = () => {
    if (!editingQuestion) return;
    const tags = editingQuestion.tags ? editingQuestion.tags.join(', ') : '';
    const tagsArray = tags ? tags.split(',').map(t => t.trim()) : [];
    
    updateQuestionMutation.mutate({
      id: editingQuestion.id,
      data: {
        stage: editingQuestion.stage,
        question: editingQuestion.question,
        description: editingQuestion.description,
        tags: tagsArray.length > 0 ? tagsArray : null,
        themeId: editingQuestion.themeId
      }
    });
  };

  const handleCreateResource = () => {
    createResourceMutation.mutate({
      stage: newResource.stage,
      title: newResource.title,
      description: newResource.description,
      url: newResource.url,
      category: newResource.category,
      imageUrl: newResource.imageUrl || null,
      tags: null,
      isActive: true
    });
  };

  const handleUpdateResource = () => {
    if (!editingResource) return;
    updateResourceMutation.mutate({
      id: editingResource.id,
      data: {
        stage: editingResource.stage,
        title: editingResource.title,
        description: editingResource.description,
        url: editingResource.url,
        category: editingResource.category,
        imageUrl: editingResource.imageUrl
      }
    });
  };

  const stageOptions = [
    { value: 1, label: "Stage 1: Values & Interests" },
    { value: 2, label: "Stage 2: Skills Assessment" },
    { value: 3, label: "Stage 3: Career Themes" },
    { value: 4, label: "Stage 4: Education Paths" },
    { value: 5, label: "Stage 5: Industry Sectors" },
    { value: 6, label: "Stage 6: Experience Planning" },
    { value: 7, label: "Stage 7: Action Plan" }
  ];

  return (
    <div className="min-h-screen forest-bg-25">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold forest-text-700">Admin Dashboard</h1>
            <p className="forest-text-600 mt-2">Manage your career exploration platform</p>
          </div>
          <Link to="/">
            <Button variant="outline" className="forest-border-300 forest-text-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
          </Link>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="questions">
              <FileText className="w-4 h-4 mr-2" />
              Questions
            </TabsTrigger>
            <TabsTrigger value="resources">
              <Upload className="w-4 h-4 mr-2" />
              Resources
            </TabsTrigger>
            <TabsTrigger value="security">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="marketing">
              <BarChart3 className="w-4 h-4 mr-2" />
              Marketing
            </TabsTrigger>
            <TabsTrigger value="engagement">
              <Bell className="w-4 h-4 mr-2" />
              Engagement
            </TabsTrigger>
          </TabsList>

          {/* App Settings Tab */}
          <TabsContent value="settings">
            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>App Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="app-name">Application Name</Label>
                  <Input
                    id="app-name"
                    value={appName}
                    onChange={(e) => setAppName(e.target.value)}
                    placeholder="Enter app name..."
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="app-description">App Description</Label>
                  <Textarea
                    id="app-description"
                    value={appDescription}
                    onChange={(e) => setAppDescription(e.target.value)}
                    placeholder="Enter app description..."
                    className="mt-2"
                  />
                </div>

                <Button onClick={saveSettings} className="forest-bg-500 hover:forest-bg-600 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Management Tab */}
          <TabsContent value="questions">
            <div className="space-y-6">
              {/* Add New Question */}
              <Card className="forest-border-200">
                <CardHeader>
                  <CardTitle>Add New Anchor Question</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Stage</Label>
                      <Select value={newQuestion.stage.toString()} onValueChange={(value) => setNewQuestion({...newQuestion, stage: parseInt(value)})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {stageOptions.map(option => (
                            <SelectItem key={option.value} value={option.value.toString()}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Tags (comma separated)</Label>
                      <Input
                        value={newQuestion.tags}
                        onChange={(e) => setNewQuestion({...newQuestion, tags: e.target.value})}
                        placeholder="exploration, values, assessment..."
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label>Question</Label>
                    <Textarea
                      value={newQuestion.question}
                      onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                      placeholder="Enter the anchor question..."
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Description (optional)</Label>
                    <Textarea
                      value={newQuestion.description}
                      onChange={(e) => setNewQuestion({...newQuestion, description: e.target.value})}
                      placeholder="Additional context or guidance..."
                      className="mt-2"
                    />
                  </div>

                  <Button 
                    onClick={handleCreateQuestion}
                    disabled={!newQuestion.question.trim() || createQuestionMutation.isPending}
                    className="forest-bg-500 hover:forest-bg-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Question
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Questions */}
              <Card className="forest-border-200">
                <CardHeader>
                  <CardTitle>Existing Questions ({questions?.length || 0})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {questions?.map((question) => (
                      <div key={question.id} className="border forest-border-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">Stage {question.stage}</Badge>
                              {question.tags && question.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            {editingQuestion?.id === question.id ? (
                              <div className="space-y-3">
                                <Textarea
                                  value={editingQuestion.question}
                                  onChange={(e) => setEditingQuestion({...editingQuestion, question: e.target.value})}
                                  className="font-medium"
                                />
                                <Textarea
                                  value={editingQuestion.description || ""}
                                  onChange={(e) => setEditingQuestion({...editingQuestion, description: e.target.value})}
                                  placeholder="Description..."
                                />
                                <div className="flex gap-2">
                                  <Button size="sm" onClick={handleUpdateQuestion} className="forest-bg-500 hover:forest-bg-600 text-white">
                                    <Save className="w-4 h-4 mr-1" />
                                    Save
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingQuestion(null)}>
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <h4 className="font-medium forest-text-700 mb-1">{question.question}</h4>
                                {question.description && (
                                  <p className="text-sm forest-text-600">{question.description}</p>
                                )}
                              </>
                            )}
                          </div>
                          {editingQuestion?.id !== question.id && (
                            <div className="flex gap-2 ml-4">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingQuestion(question)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteQuestionMutation.mutate(question.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources Management Tab */}
          <TabsContent value="resources">
            <div className="space-y-6">
              {/* Add New Resource */}
              <Card className="forest-border-200">
                <CardHeader>
                  <CardTitle>Add New Stage Resource</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Stage</Label>
                      <Select value={newResource.stage.toString()} onValueChange={(value) => setNewResource({...newResource, stage: parseInt(value)})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {stageOptions.map(option => (
                            <SelectItem key={option.value} value={option.value.toString()}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Input
                        value={newResource.category}
                        onChange={(e) => setNewResource({...newResource, category: e.target.value})}
                        placeholder="Tool, Assessment, Guide..."
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label>Title</Label>
                    <Input
                      value={newResource.title}
                      onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                      placeholder="Resource title..."
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={newResource.description}
                      onChange={(e) => setNewResource({...newResource, description: e.target.value})}
                      placeholder="Brief description of the resource..."
                    />
                  </div>

                  <div>
                    <Label>URL</Label>
                    <Input
                      value={newResource.url}
                      onChange={(e) => setNewResource({...newResource, url: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <Label>Image URL (optional)</Label>
                    <Input
                      value={newResource.imageUrl}
                      onChange={(e) => setNewResource({...newResource, imageUrl: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>

                  <Button 
                    onClick={handleCreateResource}
                    disabled={!newResource.title.trim() || !newResource.url.trim() || createResourceMutation.isPending}
                    className="forest-bg-500 hover:forest-bg-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Resource
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Resources */}
              <Card className="forest-border-200">
                <CardHeader>
                  <CardTitle>Existing Resources ({resources?.length || 0})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {resources?.map((resource) => (
                      <div key={resource.id} className="border forest-border-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">Stage {resource.stage}</Badge>
                              <Badge variant="secondary" className="text-xs">
                                {resource.category}
                              </Badge>
                            </div>
                            {editingResource?.id === resource.id ? (
                              <div className="space-y-3">
                                <Input
                                  value={editingResource.title}
                                  onChange={(e) => setEditingResource({...editingResource, title: e.target.value})}
                                  placeholder="Title..."
                                />
                                <Textarea
                                  value={editingResource.description}
                                  onChange={(e) => setEditingResource({...editingResource, description: e.target.value})}
                                  placeholder="Description..."
                                />
                                <Input
                                  value={editingResource.url}
                                  onChange={(e) => setEditingResource({...editingResource, url: e.target.value})}
                                  placeholder="URL..."
                                />
                                <div className="flex gap-2">
                                  <Button size="sm" onClick={handleUpdateResource} className="forest-bg-500 hover:forest-bg-600 text-white">
                                    <Save className="w-4 h-4 mr-1" />
                                    Save
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingResource(null)}>
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <h4 className="font-medium forest-text-700 mb-1">{resource.title}</h4>
                                <p className="text-sm forest-text-600 mb-2">{resource.description}</p>
                                <a 
                                  href={resource.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-sm text-blue-600 hover:text-blue-700"
                                >
                                  {resource.url}
                                </a>
                              </>
                            )}
                          </div>
                          {editingResource?.id !== resource.id && (
                            <div className="flex gap-2 ml-4">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingResource(resource)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteResourceMutation.mutate(resource.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Security Dashboard Tab */}
          <TabsContent value="security">
            <SecurityDashboard />
          </TabsContent>

          {/* Marketing Dashboard Tab */}
          <TabsContent value="marketing">
            <MarketingDashboard />
          </TabsContent>

          {/* User Engagement Tab */}
          <TabsContent value="engagement">
            <UserEngagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}