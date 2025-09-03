import { useState } from 'react';
import { Users, Plus, Vote, MessageCircle, Calendar, MapPin, DollarSign, Check, X } from 'lucide-react';
import { GroupPlan, GroupMember, generateGroupCompromise } from '../../lib/aiServices';

interface GroupPlannerProps {
  onPlanCreate?: (plan: GroupPlan) => void;
}

export function GroupPlanner({ onPlanCreate }: GroupPlannerProps) {
  const [currentPlan, setCurrentPlan] = useState<GroupPlan | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [planForm, setPlanForm] = useState({
    name: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: 0
  });

  const createNewPlan = () => {
    const plan: GroupPlan = {
      id: Date.now().toString(),
      name: planForm.name,
      members: [{
        id: 'creator',
        name: 'You',
        email: 'you@example.com',
        preferences: {
          interests: [],
          budget: planForm.budget,
          duration: 7,
          activities: [],
          fitnessLevel: 'moderate',
          travelStyle: 'moderate',
          groupSize: 1,
          accessibility: []
        },
        votes: {}
      }],
      destination: planForm.destination,
      startDate: new Date(planForm.startDate),
      endDate: new Date(planForm.endDate),
      budget: planForm.budget,
      status: 'planning',
      compromises: []
    };

    setCurrentPlan(plan);
    setShowCreateForm(false);
    onPlanCreate?.(plan);
  };

  const addMember = () => {
    if (!currentPlan || !newMemberEmail) return;

    const newMember: GroupMember = {
      id: Date.now().toString(),
      name: newMemberEmail.split('@')[0],
      email: newMemberEmail,
      preferences: {
        interests: [],
        budget: currentPlan.budget,
        duration: 7,
        activities: [],
        fitnessLevel: 'moderate',
        travelStyle: 'moderate',
        groupSize: currentPlan.members.length + 1,
        accessibility: []
      },
      votes: {}
    };

    setCurrentPlan({
      ...currentPlan,
      members: [...currentPlan.members, newMember]
    });
    setNewMemberEmail('');
  };

  const generateCompromises = () => {
    if (!currentPlan) return;

    const compromises = generateGroupCompromise(currentPlan.members);
    setCurrentPlan({
      ...currentPlan,
      compromises,
      status: 'voting'
    });
  };

  const votingOptions = [
    { id: 'destination', label: 'Destination', options: ['Paris, France', 'Tokyo, Japan', 'Bali, Indonesia'] },
    { id: 'budget', label: 'Budget Level', options: ['Budget-friendly', 'Moderate', 'Luxury'] },
    { id: 'activities', label: 'Main Focus', options: ['Culture & History', 'Adventure & Outdoors', 'Relaxation'] }
  ];

  if (!currentPlan) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center mb-8">
          <Users size={48} className="mx-auto mb-4 text-primary-600" />
          <h3 className="text-2xl font-bold mb-2">Group Travel Planner</h3>
          <p className="text-gray-600">Plan amazing trips with friends and family</p>
        </div>

        {!showCreateForm ? (
          <div className="text-center">
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-primary-600 text-white py-3 px-8 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Create New Group Plan
            </button>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <h4 className="text-lg font-semibold mb-4">Create Group Plan</h4>
            <div className="space-y-4">
              <div>
                <label className="form-label">Plan Name</label>
                <input
                  type="text"
                  value={planForm.name}
                  onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                  className="input"
                  placeholder="e.g., Summer Europe Trip"
                />
              </div>
              
              <div>
                <label className="form-label">Destination</label>
                <input
                  type="text"
                  value={planForm.destination}
                  onChange={(e) => setPlanForm({ ...planForm, destination: e.target.value })}
                  className="input"
                  placeholder="Where do you want to go?"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    value={planForm.startDate}
                    onChange={(e) => setPlanForm({ ...planForm, startDate: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    value={planForm.endDate}
                    onChange={(e) => setPlanForm({ ...planForm, endDate: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
              
              <div>
                <label className="form-label">Budget per Person</label>
                <input
                  type="number"
                  value={planForm.budget}
                  onChange={(e) => setPlanForm({ ...planForm, budget: Number(e.target.value) })}
                  className="input"
                  placeholder="1000"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={createNewPlan}
                  className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Create Plan
                </button>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Plan Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
            <div className="flex items-center space-x-4 text-gray-600 mt-2">
              <div className="flex items-center">
                <MapPin size={16} className="mr-1" />
                {currentPlan.destination}
              </div>
              <div className="flex items-center">
                <Calendar size={16} className="mr-1" />
                {currentPlan.startDate.toLocaleDateString()} - {currentPlan.endDate.toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <DollarSign size={16} className="mr-1" />
                ${currentPlan.budget} per person
              </div>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentPlan.status === 'planning' ? 'bg-blue-100 text-blue-800' :
            currentPlan.status === 'voting' ? 'bg-yellow-100 text-yellow-800' :
            'bg-green-100 text-green-800'
          }`}>
            {currentPlan.status.charAt(0).toUpperCase() + currentPlan.status.slice(1)}
          </div>
        </div>
      </div>

      {/* Members */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold">Group Members ({currentPlan.members.length})</h4>
          <div className="flex items-center space-x-2">
            <input
              type="email"
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
              placeholder="friend@example.com"
              className="input text-sm"
            />
            <button
              onClick={addMember}
              className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentPlan.members.map((member) => (
            <div key={member.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium">{member.name}</h5>
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <Users size={16} className="text-primary-600" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">{member.email}</p>
              <div className="text-xs text-gray-500">
                Budget: ${member.preferences.budget}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Compromises */}
      {currentPlan.status === 'planning' && currentPlan.members.length > 1 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold">AI-Generated Compromises</h4>
            <button
              onClick={generateCompromises}
              className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Generate Suggestions
            </button>
          </div>
          <p className="text-gray-600">
            Our AI will analyze everyone's preferences and suggest compromises that work for the whole group.
          </p>
        </div>
      )}

      {/* Compromises Display */}
      {currentPlan.compromises.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4">AI Recommendations</h4>
          <div className="space-y-3">
            {currentPlan.compromises.map((compromise, index) => (
              <div key={index} className="flex items-start p-3 bg-purple-50 rounded-lg">
                <Check className="text-purple-600 mr-3 mt-0.5 flex-shrink-0" size={16} />
                <span className="text-purple-800">{compromise}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Voting */}
      {currentPlan.status === 'voting' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4 flex items-center">
            <Vote className="mr-2" size={20} />
            Group Voting
          </h4>
          <div className="space-y-6">
            {votingOptions.map((option) => (
              <div key={option.id} className="border rounded-lg p-4">
                <h5 className="font-medium mb-3">{option.label}</h5>
                <div className="space-y-2">
                  {option.options.map((choice, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span>{choice}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary-600 h-2 rounded-full" 
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">
                          {Math.floor(Math.random() * currentPlan.members.length) + 1} votes
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chat */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h4 className="text-lg font-semibold mb-4 flex items-center">
          <MessageCircle className="mr-2" size={20} />
          Group Chat
        </h4>
        <div className="bg-gray-50 rounded-lg p-4 h-32 mb-4 overflow-y-auto">
          <div className="space-y-2 text-sm">
            <div className="flex items-start">
              <span className="font-medium mr-2">You:</span>
              <span className="text-gray-600">What do you all think about the AI suggestions?</span>
            </div>
            <div className="flex items-start">
              <span className="font-medium mr-2">Sarah:</span>
              <span className="text-gray-600">I love the mix of activities! Perfect balance.</span>
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 input"
          />
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}