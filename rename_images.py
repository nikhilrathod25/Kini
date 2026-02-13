import os

path = 'public/assets/nk-img'
files = [f for f in os.listdir(path) if f.endswith('.jpeg')]
files.sort()

for i, filename in enumerate(files, 1):
    new_name = f'nk-{i}.jpeg'
    os.rename(os.path.join(path, filename), os.path.join(path, new_name))
    print(f'Renamed {filename} to {new_name}')
