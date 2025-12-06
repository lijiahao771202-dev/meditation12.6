"""
@description WebSocket TTS 服务连通性测试脚本（本地）
@notes 连接 ws://localhost:8008 发送短文本，统计返回的音频字节数；仅用于开发验证，不写入磁盘。
"""
import asyncio
import json
import websockets

async def main():
    try:
        async with websockets.connect("ws://localhost:8008") as ws:
            await ws.send(json.dumps({
                "text": "这是一次连通性测试。祝你专注、平静。",
                "voice": "zh-CN-XiaoxiaoNeural",
                "rate": "-10%",
                "pitch": "+0Hz"
            }))
            total = 0
            while True:
                try:
                    msg = await ws.recv()
                except websockets.exceptions.ConnectionClosed:
                    break
                if isinstance(msg, (bytes, bytearray)):
                    total += len(msg)
            print(f"音频字节总数: {total}")
    except Exception as e:
        print(f"连接或收流失败: {e}")

if __name__ == "__main__":
    asyncio.run(main())

