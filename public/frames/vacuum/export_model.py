"""
Convert a trained vacuum_bot.pth into a file for the browser.

Usage: python export_model.py models/600.pth models/600.bin
The file name is the number of training episodes. Add it to TRAINING_EPISODES in vacuum.js to make it selectable.
Needs PyTorch and NumPy, for example from the vacuum-bot project's .venv.
"""
import sys

import numpy as np
import torch

# Same order as Brain reads them in sim.js
LAYERS = ["fc1.weight", "fc1.bias", "fc2.weight", "fc2.bias", "fc3.weight", "fc3.bias"]

source, target = sys.argv[1:3]
weights = torch.load(source, map_location="cpu", weights_only=True)

np.concatenate(
    [weights[name].numpy().astype("<f4").ravel() for name in LAYERS]
).tofile(target)

print("Saved", target)
