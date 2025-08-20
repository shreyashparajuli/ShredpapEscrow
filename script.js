        // Simple interactivity for the dashboard
        document.addEventListener('DOMContentLoaded', function() {
            const tabs = document.querySelectorAll('.tab');
            const navItems = document.querySelectorAll('.nav-item');
            
            // Tab switching
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    tabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                });
            });
            
            // Navigation items
            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    navItems.forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                });
            });
            
            // Transaction simulation
            const normalSteps = [
                { name: "Transaction Initiated", icon: "shopping-cart", time: "10:00 AM", ai: "No issues detected. Proceed to next step." },
                { name: "Deposit Received", icon: "dollar-sign", time: "10:05 AM", ai: "Payment verified. Funds secured in escrow." },
                { name: "Item Shipped", icon: "shipping-fast", time: "10:10 AM", ai: "Tracking number validated. Shipment confirmed." },
                { name: "Item Received", icon: "box-open", time: "10:15 AM", ai: "Buyer confirmation received. Item delivered successfully." },
                { name: "Funds Released", icon: "check-circle", time: "10:20 AM", ai: "All conditions met. Transaction completed successfully." }
            ];
            
            const flaggedSteps = [
                { name: "Transaction Initiated", icon: "shopping-cart", time: "10:00 AM", ai: "No issues detected. Proceed to next step." },
                { name: "Deposit Received", icon: "dollar-sign", time: "10:05 AM", ai: "Payment verified. Funds secured in escrow." },
                { name: "Item Shipped", icon: "shipping-fast", time: "10:10 AM", ai: "Tracking number validation failed. Flagging for review." },
                { name: "Manual Review Required", icon: "exclamation-triangle", time: "10:15 AM", ai: "Suspicious shipping information. Requires human verification." },
                { name: "Transaction On Hold", icon: "pause-circle", time: "10:20 AM", ai: "Transaction paused pending manual review." }
            ];
            
            const disputedSteps = [
                { name: "Transaction Initiated", icon: "shopping-cart", time: "10:00 AM", ai: "No issues detected. Proceed to next step." },
                { name: "Deposit Received", icon: "dollar-sign", time: "10:05 AM", ai: "Payment verified. Funds secured in escrow." },
                { name: "Item Shipped", icon: "shipping-fast", time: "10:10 AM", ai: "Tracking number validated. Shipment confirmed." },
                { name: "Item Received", icon: "box-open", time: "10:15 AM", ai: "Buyer reports damaged item. Dispute initiated." },
                { name: "Dispute Resolution", icon: "gavel", time: "10:20 AM", ai: "Escalating to dispute resolution team for mediation." }
            ];
            
            let currentStep = 0;
            let currentSteps = normalSteps;
            const nextStepBtn = document.getElementById('next-step-btn');
            const currentStepName = document.getElementById('current-step-name');
            const currentStepTime = document.getElementById('current-step-time');
            const stepHistory = document.getElementById('step-history');
            const progressFill = document.getElementById('progress-fill');
            const aiResults = document.getElementById('ai-results');
            const resetDemoBtn = document.getElementById('reset-demo');
            const demoNormalBtn = document.getElementById('demo-normal');
            const demoFlaggedBtn = document.getElementById('demo-flagged');
            const demoDisputedBtn = document.getElementById('demo-disputed');
            
            function updateSimulation() {
                // Update current step
                currentStepName.textContent = currentSteps[currentStep].name;
                currentStepTime.textContent = `Today, ${currentSteps[currentStep].time}`;
                
                // Update AI analysis
                aiResults.textContent = currentSteps[currentStep].ai;
                
                // Update progress bar
                progressFill.style.width = `${(currentStep / (currentSteps.length - 1)) * 100}%`;
                
                // If we've reached the final step, disable the button
                if (currentStep === currentSteps.length - 1) {
                    nextStepBtn.textContent = 'Transaction Completed';
                    nextStepBtn.disabled = true;
                    
                    if (currentSteps === normalSteps) {
                        nextStepBtn.style.backgroundColor = '#1cc88a';
                    } else if (currentSteps === flaggedSteps) {
                        nextStepBtn.style.backgroundColor = '#f6c23e';
                    } else {
                        nextStepBtn.style.backgroundColor = '#e74a3b';
                    }
                } else {
                    nextStepBtn.disabled = false;
                    nextStepBtn.textContent = 'Next Step';
                    nextStepBtn.style.backgroundColor = '#4ecdc4';
                }
            }
            
            function resetSimulation() {
                currentStep = 0;
                stepHistory.innerHTML = `
                    <div class="history-item">
                        <div class="history-icon">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <div class="history-details">
                            <div class="history-name">Transaction Initiated</div>
                            <div class="history-time">Today, 10:00 AM</div>
                        </div>
                    </div>
                `;
                updateSimulation();
            }
            
            nextStepBtn.addEventListener('click', function() {
                if (currentStep < currentSteps.length - 1) {
                    currentStep++;
                    
                    // Add to history
                    const historyItem = document.createElement('div');
                    historyItem.className = 'history-item';
                    historyItem.innerHTML = `
                        <div class="history-icon">
                            <i class="fas fa-${currentSteps[currentStep].icon}"></i>
                        </div>
                        <div class="history-details">
                            <div class="history-name">${currentSteps[currentStep].name}</div>
                            <div class="history-time">Today, ${currentSteps[currentStep].time}</div>
                        </div>
                    `;
                    stepHistory.appendChild(historyItem);
                    
                    updateSimulation();
                }
            });
            
            resetDemoBtn.addEventListener('click', resetSimulation);
            
            demoNormalBtn.addEventListener('click', function() {
                currentSteps = normalSteps;
                resetSimulation();
            });
            
            demoFlaggedBtn.addEventListener('click', function() {
                currentSteps = flaggedSteps;
                resetSimulation();
            });
            
            demoDisputedBtn.addEventListener('click', function() {
                currentSteps = disputedSteps;
                resetSimulation();
            });
            
            // Initialize simulation
            updateSimulation();
        });