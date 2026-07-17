import "@testing-library/jest-dom";

import { server } from "./mocks/server";

// 所有測試開始前啟動 MSW Server
beforeAll(() => server.listen())

// 每個測試結束後 reset handlers，防止測試間互相污染。
afterEach(() => server.resetHandlers())

// 所有測試結束後關閉 MSW Server
afterAll(() => server.close())