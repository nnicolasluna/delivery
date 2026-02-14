"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaOrderRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../persistence/prisma/prisma.service");
const order_entity_1 = require("../../domain/entities/order.entity");
const order_item_entity_1 = require("../../domain/entities/order-item.entity");
const order_status_history_entity_1 = require("../../domain/entities/order-status-history.entity");
let PrismaOrderRepository = class PrismaOrderRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    mapToDomain(prismaOrder) {
        return new order_entity_1.Order(prismaOrder.id, prismaOrder.clientId, prismaOrder.merchantId, prismaOrder.status, Number(prismaOrder.subtotal), Number(prismaOrder.costoEnvio), Number(prismaOrder.montoDescuento), Number(prismaOrder.total), prismaOrder.direccionEntrega, prismaOrder.entregaLat, prismaOrder.entregaLng, prismaOrder.createdAt, prismaOrder.updatedAt, prismaOrder.courierId, prismaOrder.promotionId, prismaOrder.items?.map((item) => new order_item_entity_1.OrderItem(item.id, item.orderId, item.productId, item.cantidad, Number(item.precioUnitario))), prismaOrder.statusHistory?.map((history) => new order_status_history_entity_1.OrderStatusHistory(history.id, history.orderId, history.statusNuevo, history.fecha, history.statusAnterior)));
    }
    async create(createOrderDto) {
        const { items, ...orderData } = createOrderDto;
        const productIds = items.map(i => i.productId);
        const products = await this.prisma.product.findMany({
            where: { id: { in: productIds } },
        });
        let subtotal = 0;
        const orderItemsData = items.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product)
                throw new Error(`Product ${item.productId} not found`);
            const price = Number(product.precio);
            subtotal += price * item.cantidad;
            return {
                productId: item.productId,
                cantidad: item.cantidad,
                precioUnitario: price,
            };
        });
        const costoEnvio = 0;
        const montoDescuento = 0;
        const total = subtotal + costoEnvio - montoDescuento;
        const createdOrder = await this.prisma.order.create({
            data: {
                clientId: orderData.clientId,
                merchantId: orderData.merchantId,
                promotionId: orderData.promotionId,
                status: 'pendiente',
                direccionEntrega: orderData.direccionEntrega,
                entregaLat: orderData.entregaLat,
                entregaLng: orderData.entregaLng,
                subtotal,
                costoEnvio,
                montoDescuento,
                total,
                items: {
                    create: orderItemsData,
                },
                statusHistory: {
                    create: {
                        statusNuevo: 'pendiente',
                        fecha: new Date(),
                    },
                },
            },
            include: {
                items: true,
                statusHistory: true,
            },
        });
        return this.mapToDomain(createdOrder);
    }
    async findById(id) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: { items: true, statusHistory: true },
        });
        return order ? this.mapToDomain(order) : null;
    }
    async findAll() {
        const orders = await this.prisma.order.findMany({
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }
    async findByClient(clientId) {
        const orders = await this.prisma.order.findMany({
            where: { clientId },
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }
    async findByMerchant(merchantId) {
        const orders = await this.prisma.order.findMany({
            where: { merchantId },
            include: { items: true, statusHistory: true },
        });
        return orders.map(o => this.mapToDomain(o));
    }
    async updateStatus(id, status) {
        const order = await this.prisma.$transaction(async (prisma) => {
            const currentOrder = await prisma.order.findUnique({ where: { id } });
            if (!currentOrder)
                throw new Error('Order not found');
            const updated = await prisma.order.update({
                where: { id },
                data: { status },
                include: { items: true, statusHistory: true },
            });
            await prisma.orderStatusHistory.create({
                data: {
                    orderId: id,
                    statusAnterior: currentOrder.status,
                    statusNuevo: status,
                },
            });
            return prisma.order.findUnique({
                where: { id },
                include: { items: true, statusHistory: true }
            });
        });
        return this.mapToDomain(order);
    }
    async assignCourier(id, courierId) {
        const order = await this.prisma.order.update({
            where: { id },
            data: { courierId },
            include: { items: true, statusHistory: true },
        });
        return this.mapToDomain(order);
    }
};
exports.PrismaOrderRepository = PrismaOrderRepository;
exports.PrismaOrderRepository = PrismaOrderRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaOrderRepository);
//# sourceMappingURL=prisma-order.repository.js.map