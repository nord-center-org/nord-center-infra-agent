# Gera a malha 3D (só a forma) de um personagem a partir da ilustração, rodando localmente.
# Uso: python gerar_forma.py <imagem.png com fundo transparente> <saida.glb> [passos] [octree]
import sys, time, os
# Não baixe pesos na execução nem envie imagem a serviço externo.
os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["TRANSFORMERS_OFFLINE"] = "1"
# O clone do Hunyuan3D-2 fica na pasta de trabalho (GERADOR_3D ou a pasta atual), não na skill.
sys.path.insert(0, os.path.join(os.environ.get("GERADOR_3D", os.getcwd()), "Hunyuan3D-2"))
import torch
from PIL import Image
from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline, FaceReducer, FloaterRemover, DegenerateFaceRemover

entrada, saida = sys.argv[1], sys.argv[2]
passos = int(sys.argv[3]) if len(sys.argv) > 3 else 5
octree = int(sys.argv[4]) if len(sys.argv) > 4 else 256

t = time.time()
pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
    "tencent/Hunyuan3D-2mini", subfolder="hunyuan3d-dit-v2-mini-turbo", use_safetensors=True, device="cuda", dtype=torch.float16)
pipe.enable_flashvdm(mc_algo="mc")
print("carregado", round(time.time() - t), "s", flush=True)
img = Image.open(entrada).convert("RGBA")
t = time.time()
malha = pipe(image=img, num_inference_steps=passos, octree_resolution=octree, num_chunks=8000,
             generator=torch.manual_seed(1234), output_type="trimesh")[0]
print("gerado", round(time.time() - t), "s", "faces", len(malha.faces), "vram pico GB", round(torch.cuda.max_memory_allocated() / 1e9, 2), flush=True)
malha = FloaterRemover()(malha)
malha = DegenerateFaceRemover()(malha)
malha = FaceReducer()(malha, max_facenum=120000)
malha.export(saida)
print("salvo", saida, len(malha.faces))
